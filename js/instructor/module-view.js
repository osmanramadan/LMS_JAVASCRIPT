import { getCurrentInstructor, getAuthorizedCourse, getOrSeed } from "./permissions.js";

const moduleSubtitle = document.getElementById("module-subtitle");
const moduleTitle= document.getElementById("module-title");
const detailsGrid = document.getElementById("module-details-grid");
const detailsCard = document.getElementById("module-details-card");
const lessonsCard = document.getElementById("lessons-card");
const lessonsTbody = document.getElementById("lessons-tbody");
const feedbackBox = document.getElementById("module-feedback");
const editModuleLink = document.getElementById("edit-module-link");
const createLessonBtn= document.getElementById("create-lesson-btn");

let currentInstructor = null;
let currentModule = null;
let currentCourse = null;

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function showMessage(text, isError) {
  feedbackBox.innerHTML = "";
  const badge= document.createElement("span");
  badge.className = isError ? "badge unread" : "badge success";
  badge.textContent = text;
  feedbackBox.appendChild(badge);
}

function addDetail(label, value) {
  const div = document.createElement("div");
  const span = document.createElement("span");
  span.className = "muted";
  span.textContent= label;
  const p = document.createElement("p");
  p.className = "strong";
  p.textContent = value;
  div.append(span, p);
  detailsGrid.appendChild(div);
}

function moveLesson(lessonId, dir) {
  const allLessons = getData("lessons");
  const modLessons = allLessons
    .filter((l) => Number(l.module_id) === Number(currentModule.id))
    .sort((a, b) => Number(a.order) - Number(b.order));

  const idx = modLessons.findIndex((l) => Number(l.id) === Number(lessonId));
  const swapIdx= idx + dir;
  if (idx < 0 || swapIdx < 0 || swapIdx >= modLessons.length) return;

  modLessons.forEach((l, i) => {
    l.order = i + 1;
  });
  const temp = modLessons[idx].order;
  modLessons[idx].order = modLessons[swapIdx].order;
  modLessons[swapIdx].order = temp;

  saveData("lessons", allLessons);
  renderLessons();
  showMessage("Lesson order updated.", false);
}

function deleteLesson(lessonId) {
  const allLessons = getData("lessons");
  const target = allLessons.find((l) => Number(l.id) === Number(lessonId));
  if (!target) return;

  if (!confirm(`Delete lesson "${target.title}"?`)) return;

  const updated= allLessons.filter((l) => Number(l.id) !== Number(lessonId));
  updated
    .filter((l) => Number(l.module_id) === Number(currentModule.id))
    .sort((a, b) => Number(a.order) - Number(b.order))
    .forEach((l, i) => {
      l.order = i + 1;
    });

  saveData("lessons", updated);

  const progress = getData("lessonProgress").filter((p) => Number(p.lesson_id) !== Number(lessonId));
  saveData("lessonProgress", progress);

  renderLessons();
  showMessage("Lesson deleted.", false);
}

function openLessonModal(existingLesson) {
  const isEdit = Boolean(existingLesson);
  const dialog = document.createElement("dialog");
  dialog.className = "modal-dialog";

  const modLessons = getData("lessons").filter((l) => Number(l.module_id) === Number(currentModule.id));

  dialog.innerHTML = `
    <div class="modal-head">
      <h2 class="section-title">${isEdit ? "Edit Lesson" : "Create Lesson"}</h2>
      <button type="button" class="icon-button close-dialog"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <form class="modal-body" id="lesson-modal-form" novalidate>
      <p id="lesson-form-error" class="muted" style="color:#b42318;display:none"></p>
      <label class="label">Lesson title<input class="input" id="l-title" type="text" required></label>
      <label class="label">Description<textarea class="input" id="l-desc" rows="2" required></textarea></label>
      <label class="label">Content<textarea class="input" id="l-content" rows="3" required></textarea></label>
      <label class="label">Resource URL (Video / PDF / Link)<input class="input" id="l-url" type="url"></label>
      <label class="label">Order<input class="input" id="l-order" type="number" min="1" required></label>
      <div class="modal-actions">
        <button type="button" class="button" id="l-cancel">Cancel</button>
        <button type="submit" class="button primary">${isEdit ? "Save changes" : "Save lesson"}</button>
      </div>
    </form>
  `;

  document.body.appendChild(dialog);

  const titleInput = dialog.querySelector("#l-title");
  const descInput = dialog.querySelector("#l-desc");
  const contentInput = dialog.querySelector("#l-content");
  const urlInput = dialog.querySelector("#l-url");
  const orderInput = dialog.querySelector("#l-order");
  const errEl = dialog.querySelector("#lesson-form-error");

  if (isEdit) {
    titleInput.value = existingLesson.title;
    descInput.value = existingLesson.description || "";
    contentInput.value = existingLesson.content || "";
    urlInput.value = existingLesson.resource_url || "";
    orderInput.value = existingLesson.order;
  } else {
    orderInput.value = modLessons.length + 1;
  }

  dialog.querySelector(".close-dialog").onclick = (e) => {
    e.stopPropagation();
    dialog.close();
  };
  dialog.querySelector("#l-cancel").onclick = (e) => {
    e.stopPropagation();
    dialog.close();
  };
  dialog.addEventListener("close", () => dialog.remove());

  dialog.querySelector("#lesson-modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const content = contentInput.value.trim();
    const resourceUrl = urlInput.value.trim() || null;
    const order = Number(orderInput.value);

    if (!title || !description || !content) {
      errEl.textContent = "Title, description, and content are required.";
      errEl.style.display = "block";
      return;
    }
    if (!Number.isInteger(order) || order < 1) {
      errEl.textContent = "Order must be 1 or greater.";
      errEl.style.display = "block";
      return;
    }

    const allLessons = getData("lessons");
    if (isEdit) {
      const idx = allLessons.findIndex((l) => Number(l.id) === Number(existingLesson.id));
      if (idx !== -1) {
        allLessons[idx].title = title;
        allLessons[idx].description = description;
        allLessons[idx].content = content;
        allLessons[idx].resource_url = resourceUrl;
        allLessons[idx].order = order;
      }
      saveData("lessons", allLessons);
      dialog.close();
      renderLessons();
      showMessage(`Lesson "${title}" updated.`, false);
    } else {
      let maxId = 0;
      allLessons.forEach((l) => {
        if (Number(l.id) > maxId) maxId = Number(l.id);
      });
      allLessons.push({
        id: maxId + 1,
        course_id: Number(currentModule.course_id),
        module_id: Number(currentModule.id),
        title,
        description,
        content,
        resource_url: resourceUrl,
        order,
      });
      saveData("lessons", allLessons);
      dialog.close();
      renderLessons();
      showMessage(`Lesson "${title}" created.`, false);
    }
  });

  dialog.showModal();
}

function renderLessons() {
  const allLessons = getData("lessons");
  const enrollments = getData("enrollments").filter(
    (e) => Number(e.course_id) === Number(currentModule.course_id) && e.status === "active",
  );
  const progressList = getData("lessonProgress");

  const modLessons = allLessons
    .filter((l) => Number(l.module_id) === Number(currentModule.id))
    .sort((a, b) => Number(a.order) - Number(b.order));

  lessonsTbody.innerHTML = "";

  if (modLessons.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.className = "muted";
    td.textContent = "No lessons in this module yet.";
    tr.appendChild(td);
    lessonsTbody.appendChild(tr);
    return;
  }

  modLessons.forEach((lesson, index) => {
    const completedCount = progressList.filter(
      (p) => Number(p.lesson_id) === Number(lesson.id) && p.is_completed === true,
    ).length;
    const pct = enrollments.length === 0 ? 0 : Math.round((completedCount / enrollments.length) * 100);

    const tr = document.createElement("tr");

    const titleTd = document.createElement("td");
    titleTd.className = "strong";
    titleTd.textContent = lesson.title;

    const orderTd = document.createElement("td");
    orderTd.textContent = lesson.order;

    const progressTd = document.createElement("td");
    progressTd.textContent = `${pct}%`;

    const actionsTd = document.createElement("td");

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "button ghost";
    upBtn.textContent = "↑";
    upBtn.disabled = index === 0;
    upBtn.onclick = (e) => {
      e.stopPropagation();
      moveLesson(lesson.id, -1);
    };

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "button ghost";
    downBtn.textContent = "↓";
    downBtn.disabled = index === modLessons.length - 1;
    downBtn.onclick = (e) => {
      e.stopPropagation();
      moveLesson(lesson.id, 1);
    };

    const viewLink = document.createElement("a");
    viewLink.className = "button ghost";
    viewLink.href = `instructor-lesson-view.html?id=${encodeURIComponent(lesson.id)}`;
    viewLink.textContent = "View";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "button ghost";
    editBtn.textContent = "Edit";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      openLessonModal(lesson);
    };

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "button ghost";
    delBtn.textContent = "Delete";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      deleteLesson(lesson.id);
    };

    actionsTd.append(upBtn, downBtn, viewLink, editBtn, delBtn);
    tr.append(titleTd, orderTd, progressTd, actionsTd);
    lessonsTbody.appendChild(tr);
  });
}

async function init() {
  const [users, courses, modules] = await Promise.all([
    getOrSeed("users"),
    getOrSeed("courses"),
    getOrSeed("modules"),
    getOrSeed("lessons"),
    getOrSeed("enrollments"),
    getOrSeed("lessonProgress"),
  ]);

  currentInstructor = getCurrentInstructor(users);

  const params = new URLSearchParams(window.location.search);
  const moduleId = params.get("id");
  currentModule = modules.find((m) => Number(m.id) === Number(moduleId));
  currentCourse = currentModule ? getAuthorizedCourse(currentModule.course_id, currentInstructor, courses) : null;

  if (!currentInstructor || !currentModule || !currentCourse) {
    moduleSubtitle.textContent = "Access denied";
    detailsCard.style.display = "none";
    lessonsCard.style.display = "none";
    editModuleLink.style.display = "none";
    createLessonBtn.style.display = "none";
    showMessage("Module not found or not assigned to your account.", true);
    return;
  }

  moduleSubtitle.textContent = currentModule.title;
  moduleTitle.textContent = currentModule.title;
  editModuleLink.href = `instructor-module-edit.html?id=${encodeURIComponent(currentModule.id)}`;

  detailsGrid.innerHTML = "";
  addDetail("Course", currentCourse.name);
  addDetail("Description", currentModule.description || "-");
  addDetail("Order", currentModule.order);

  createLessonBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLessonModal(null);
  });

  renderLessons();
}

init();
