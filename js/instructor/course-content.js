import {
  getCurrentInstructor,
  getAuthorizedCourse,
  getOrSeed,
} from "./permissions.js";

const modulesTbody = document.getElementById("modules-tbody");
const modulesCount = document.getElementById("modules-count");
const modulesSummary = document.getElementById("modules-summary");
const moduleSearch = document.getElementById("module-search");
const courseFilter = document.getElementById("course-filter");
const createModuleBtn = document.getElementById("create-module-btn");
const feedbackBox = document.getElementById("module-feedback");

let currentInstructor = null;
let allCourses = [];
let assignedCourses = [];

function getList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function nextId(list) {
  return (
    list.reduce((max, item) => {
      const id = Number(item.id);
      return Number.isFinite(id) && id > max ? id : max;
    }, 0) + 1
  );
}

function showFeedback(message, isError = false) {
  feedbackBox.replaceChildren();
  const badge = document.createElement("span");
  badge.className = isError ? "badge unread" : "badge success";
  const dot = document.createElement("span");
  dot.className = "badge-dot";
  badge.append(dot, document.createTextNode(message));
  feedbackBox.appendChild(badge);
}

function renderEmptyRow(message) {
  modulesTbody.replaceChildren();
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 5;
  cell.className = "muted";
  cell.textContent = message;
  row.appendChild(cell);
  modulesTbody.appendChild(row);
}

function getInstructorModules() {
  const allowedIds = new Set(assignedCourses.map((c) => Number(c.id)));
  return getList("modules")
    .filter((mod) => allowedIds.has(Number(mod.course_id)))
    .sort((a, b) => {
      if (Number(a.course_id) !== Number(b.course_id)) {
        return Number(a.course_id) - Number(b.course_id);
      }
      return Number(a.order) - Number(b.order);
    });
}

function moveModule(moduleId, direction) {
  const allModules = getList("modules");
  const target = allModules.find((m) => Number(m.id) === Number(moduleId));
  if (!target) return;

  if (!getAuthorizedCourse(target.course_id, currentInstructor, allCourses)) {
    showFeedback("Access denied: you can only reorder modules in your courses.", true);
    return;
  }

  const courseModules = allModules
    .filter((m) => Number(m.course_id) === Number(target.course_id))
    .sort((a, b) => Number(a.order) - Number(b.order));

  const idx = courseModules.findIndex((m) => Number(m.id) === Number(moduleId));
  const swapIdx = idx + direction;
  if (idx < 0 || swapIdx < 0 || swapIdx >= courseModules.length) return;

  courseModules.forEach((m, i) => {
    m.order = i + 1;
  });
  const temp = courseModules[idx].order;
  courseModules[idx].order = courseModules[swapIdx].order;
  courseModules[swapIdx].order = temp;

  saveList("modules", allModules);
  renderModules();
  showFeedback("Module order updated.");
}

function deleteModule(moduleId) {
  const allModules = getList("modules");
  const target = allModules.find((m) => Number(m.id) === Number(moduleId));
  if (!target) return;

  if (!getAuthorizedCourse(target.course_id, currentInstructor, allCourses)) {
    showFeedback("Access denied: you can only delete modules in your courses.", true);
    return;
  }

  const allLessons = getList("lessons");
  const relatedLessons = allLessons.filter(
    (l) => Number(l.module_id) === Number(target.id),
  );

  const confirmText =
    relatedLessons.length > 0
      ? `Delete module "${target.title}" and its ${relatedLessons.length} lesson(s)?`
      : `Delete module "${target.title}"?`;

  if (!window.confirm(confirmText)) return;

  const remainingModules = allModules.filter(
    (m) => Number(m.id) !== Number(target.id),
  );
  remainingModules
    .filter((m) => Number(m.course_id) === Number(target.course_id))
    .sort((a, b) => Number(a.order) - Number(b.order))
    .forEach((m, i) => {
      m.order = i + 1;
    });

  saveList("modules", remainingModules);

  if (relatedLessons.length > 0) {
    const deletedIds = new Set(relatedLessons.map((l) => Number(l.id)));
    saveList(
      "lessons",
      allLessons.filter((l) => !deletedIds.has(Number(l.id))),
    );
    saveList(
      "lessonProgress",
      getList("lessonProgress").filter((p) => !deletedIds.has(Number(p.lesson_id))),
    );
  }

  renderModules();
  showFeedback(`Module "${target.title}" deleted.`);
}

function openModuleDialog(existingModule = null) {
  if (!currentInstructor || assignedCourses.length === 0) {
    showFeedback("No assigned courses available.", true);
    return;
  }

  const isEdit = Boolean(existingModule);
  const dialog = document.createElement("dialog");
  dialog.className = "modal-dialog";

  const head = document.createElement("div");
  head.className = "modal-head";
  const titleEl = document.createElement("h2");
  titleEl.className = "section-title";
  titleEl.textContent = isEdit ? "Edit Module" : "Create Module";
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "icon-button close-dialog";
  closeBtn.setAttribute("aria-label", "Close");
  const closeIcon = document.createElement("i");
  closeIcon.className = "fa-solid fa-xmark";
  closeBtn.appendChild(closeIcon);
  head.append(titleEl, closeBtn);

  const form = document.createElement("form");
  form.className = "modal-body";
  form.noValidate = true;

  const errorText = document.createElement("p");
  errorText.className = "muted";
  errorText.style.color = "#b42318";
  errorText.style.display = "none";

  const courseLabel = document.createElement("label");
  courseLabel.className = "label";
  courseLabel.textContent = "Course";
  const courseSelect = document.createElement("select");
  courseSelect.className = "input";
  assignedCourses.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = String(c.id);
    opt.textContent = c.name;
    courseSelect.appendChild(opt);
  });
  if (isEdit) {
    courseSelect.value = String(existingModule.course_id);
  } else if (courseFilter.value) {
    courseSelect.value = courseFilter.value;
  }
  courseLabel.appendChild(courseSelect);

  const nameLabel = document.createElement("label");
  nameLabel.className = "label";
  nameLabel.textContent = "Module title";
  const nameInput = document.createElement("input");
  nameInput.className = "input";
  nameInput.type = "text";
  nameInput.value = isEdit ? existingModule.title : "";
  nameLabel.appendChild(nameInput);

  const descLabel = document.createElement("label");
  descLabel.className = "label";
  descLabel.textContent = "Description";
  const descInput = document.createElement("textarea");
  descInput.className = "input";
  descInput.rows = 3;
  descInput.value = isEdit ? existingModule.description || "" : "";
  descLabel.appendChild(descInput);

  const getDefaultOrder = () => {
    const cid = Number(courseSelect.value);
    return getList("modules").filter((m) => Number(m.course_id) === cid).length + 1;
  };

  const orderLabel = document.createElement("label");
  orderLabel.className = "label";
  orderLabel.textContent = "Order";
  const orderInput = document.createElement("input");
  orderInput.className = "input";
  orderInput.type = "number";
  orderInput.min = "1";
  orderInput.step = "1";
  orderInput.value = isEdit ? String(existingModule.order) : String(getDefaultOrder());
  orderLabel.appendChild(orderInput);

  if (!isEdit) {
    courseSelect.addEventListener("change", () => {
      orderInput.value = String(getDefaultOrder());
    });
  }

  const actions = document.createElement("div");
  actions.className = "modal-actions";
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "button";
  cancelBtn.textContent = "Cancel";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "button primary";
  saveBtn.textContent = isEdit ? "Save changes" : "Save module";
  actions.append(cancelBtn, saveBtn);

  form.append(errorText, courseLabel, nameLabel, descLabel, orderLabel, actions);
  dialog.append(head, form);
  document.body.appendChild(dialog);

  const showError = (msg) => {
    errorText.textContent = msg;
    errorText.style.display = "block";
  };

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dialog.close();
  });
  cancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const courseId = Number(courseSelect.value);
    const title = nameInput.value.trim();
    const description = descInput.value.trim();
    const order = Number(orderInput.value);

    if (!title) {
      showError("Module title is required.");
      return;
    }
    if (!description) {
      showError("Module description is required.");
      return;
    }
    if (!Number.isInteger(order) || order < 1) {
      showError("Order must be a whole number of 1 or higher.");
      return;
    }
    if (!getAuthorizedCourse(courseId, currentInstructor, allCourses)) {
      showError("Access denied: this course is not assigned to you.");
      return;
    }

    const allModules = getList("modules");
    if (isEdit) {
      const idx = allModules.findIndex(
        (m) => Number(m.id) === Number(existingModule.id),
      );
      if (idx === -1) {
        showError("Module no longer exists.");
        return;
      }
      if (!getAuthorizedCourse(allModules[idx].course_id, currentInstructor, allCourses)) {
        showError("Access denied.");
        return;
      }
      allModules[idx] = {
        ...allModules[idx],
        course_id: courseId,
        title,
        description,
        order,
      };
      saveList("modules", allModules);
      dialog.close();
      renderModules();
      showFeedback(`Module "${title}" updated.`);
    } else {
      allModules.push({
        id: nextId(allModules),
        course_id: courseId,
        title,
        description,
        order,
      });
      saveList("modules", allModules);
      dialog.close();
      renderModules();
      showFeedback(`Module "${title}" created.`);
    }
  });

  dialog.showModal();
}

function renderModules() {
  if (!currentInstructor) {
    modulesCount.textContent = "Access denied.";
    modulesSummary.textContent = "Showing 0 modules";
    if (createModuleBtn) createModuleBtn.disabled = true;
    renderEmptyRow("You must be signed in as an active Instructor.");
    return;
  }

  const query = moduleSearch.value.trim().toLowerCase();
  const selectedCourseId = courseFilter.value;
  const lessons = getList("lessons");

  const instructorModules = getInstructorModules();
  const filtered = instructorModules.filter((mod) => {
    const course = assignedCourses.find(
      (c) => Number(c.id) === Number(mod.course_id),
    );
    const matchesCourse =
      !selectedCourseId || Number(mod.course_id) === Number(selectedCourseId);
    const matchesQuery =
      mod.title.toLowerCase().includes(query) ||
      (mod.description || "").toLowerCase().includes(query) ||
      (course && course.name.toLowerCase().includes(query));
    return matchesCourse && matchesQuery;
  });

  modulesCount.textContent = `${filtered.length} records in this view.`;
  modulesSummary.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "module" : "modules"}`;
  modulesTbody.replaceChildren();

  if (filtered.length === 0) {
    renderEmptyRow('No modules found. Click "Create module" to add one.');
    return;
  }

  filtered.forEach((mod) => {
    const course = assignedCourses.find(
      (c) => Number(c.id) === Number(mod.course_id),
    );
    const lessonCount = lessons.filter(
      (l) => Number(l.module_id) === Number(mod.id),
    ).length;

    const siblings = instructorModules.filter(
      (m) => Number(m.course_id) === Number(mod.course_id),
    );
    const pos = siblings.findIndex((m) => Number(m.id) === Number(mod.id));

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const nameEl = document.createElement("span");
    nameEl.className = "strong";
    nameEl.textContent = mod.title;
    nameCell.appendChild(nameEl);
    if (mod.description) {
      const descEl = document.createElement("p");
      descEl.className = "muted small";
      descEl.textContent = mod.description;
      nameCell.appendChild(descEl);
    }

    const courseCell = document.createElement("td");
    courseCell.textContent = course ? course.name : `Course #${mod.course_id}`;

    const lessonsCell = document.createElement("td");
    lessonsCell.textContent = `${lessonCount} ${lessonCount === 1 ? "lesson" : "lessons"}`;

    const orderCell = document.createElement("td");
    orderCell.textContent = String(mod.order);

    const actionsCell = document.createElement("td");
    actionsCell.className = "right";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "button ghost";
    upBtn.title = "Move up";
    upBtn.textContent = "↑";
    upBtn.disabled = pos <= 0;
    upBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveModule(mod.id, -1);
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "button ghost";
    downBtn.title = "Move down";
    downBtn.textContent = "↓";
    downBtn.disabled = pos === -1 || pos >= siblings.length - 1;
    downBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveModule(mod.id, 1);
    });

    const viewLink = document.createElement("a");
    viewLink.className = "button ghost";
    viewLink.href = `instructor-module-view.html?id=${encodeURIComponent(mod.id)}`;
    viewLink.textContent = "View";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "button ghost";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModuleDialog(mod);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "button ghost";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteModule(mod.id);
    });

    actionsCell.append(upBtn, downBtn, viewLink, editBtn, deleteBtn);
    row.append(nameCell, courseCell, lessonsCell, orderCell, actionsCell);
    modulesTbody.appendChild(row);
  });
}

async function init() {
  const [users, courses] = await Promise.all([
    getOrSeed("users"),
    getOrSeed("courses"),
    getOrSeed("modules"),
    getOrSeed("lessons"),
    getOrSeed("lessonProgress"),
  ]);

  allCourses = courses;
  currentInstructor = getCurrentInstructor(users);
  assignedCourses = currentInstructor
    ? allCourses.filter(
        (c) => Number(c.instructor_id) === Number(currentInstructor.id),
      )
    : [];

  assignedCourses.forEach((course) => {
    const opt = document.createElement("option");
    opt.value = String(course.id);
    opt.textContent = course.name;
    courseFilter.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  const preselectedCourseId = params.get("courseId");
  if (
    preselectedCourseId &&
    assignedCourses.some((c) => Number(c.id) === Number(preselectedCourseId))
  ) {
    courseFilter.value = preselectedCourseId;
  }

  createModuleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModuleDialog(null);
  });
  moduleSearch.addEventListener("input", renderModules);
  courseFilter.addEventListener("change", renderModules);

  renderModules();
}

init();
