import { getCurrentInstructor, getAuthorizedCourse, getOrSeed } from "./permissions.js";

const form = document.getElementById("module-edit-form");
const subtitle= document.getElementById("edit-module-subtitle");
const titleHeading = document.getElementById("edit-module-title");
const feedbackBox = document.getElementById("edit-module-feedback");
const editCard= document.getElementById("edit-module-card");
const backLink = document.getElementById("back-to-module");
const cancelLink = document.getElementById("cancel-edit-link");

const titleInput = document.getElementById("mod-title");
const courseSelect= document.getElementById("mod-course");
const descInput = document.getElementById("mod-description");
const orderInput = document.getElementById("mod-order");

let currentInstructor = null;
let allCourses = [];
let targetModule = null;

function showMsg(text, isError) {
  feedbackBox.innerHTML = "";
  const p = document.createElement("p");
  p.className = isError ? "badge unread" : "badge success";
  p.textContent= text;
  feedbackBox.appendChild(p);
}

async function init() {
  const [users, courses, modules] = await Promise.all([
    getOrSeed("users"),
    getOrSeed("courses"),
    getOrSeed("modules"),
  ]);

  allCourses = courses;
  currentInstructor = getCurrentInstructor(users);

  const params= new URLSearchParams(window.location.search);
  const moduleId = params.get("id");

  targetModule = modules.find((m) => Number(m.id) === Number(moduleId));

  if (!currentInstructor || !targetModule || !getAuthorizedCourse(targetModule.course_id, currentInstructor, allCourses)) {
    subtitle.textContent = "Access denied";
    editCard.style.display = "none";
    showMsg("This module is not found or not assigned to your account.", true);
    return;
  }

  const myCourses = allCourses.filter((c) => Number(c.instructor_id) === Number(currentInstructor.id));
  myCourses.forEach((c) => {
    const opt= document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    courseSelect.appendChild(opt);
  });

  subtitle.textContent = targetModule.title;
  titleHeading.textContent = targetModule.title;
  titleInput.value= targetModule.title;
  courseSelect.value = String(targetModule.course_id);
  descInput.value = targetModule.description || "";
  orderInput.value = targetModule.order;

  backLink.href = `instructor-module-view.html?id=${encodeURIComponent(targetModule.id)}`;
  cancelLink.href= `instructor-module-view.html?id=${encodeURIComponent(targetModule.id)}`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTitle = titleInput.value.trim();
  const newCourseId = Number(courseSelect.value);
  const newDesc= descInput.value.trim();
  const newOrder = Number(orderInput.value);

  if (!newTitle || !newDesc) {
    showMsg("Please enter module title and description.", true);
    return;
  }
  if (!Number.isInteger(newOrder) || newOrder < 1) {
    showMsg("Order must be 1 or greater.", true);
    return;
  }
  if (!getAuthorizedCourse(newCourseId, currentInstructor, allCourses)) {
    showMsg("Access denied: you cannot move module to this course.", true);
    return;
  }

  const modules = JSON.parse(localStorage.getItem("modules")) || [];
  const index = modules.findIndex((m) => Number(m.id) === Number(targetModule.id));
  if (index === -1) {
    showMsg("Module not found.", true);
    return;
  }

  modules[index].title = newTitle;
  modules[index].course_id = newCourseId;
  modules[index].description= newDesc;
  modules[index].order = newOrder;

  localStorage.setItem("modules", JSON.stringify(modules));
  window.location.href = `instructor-module-view.html?id=${encodeURIComponent(targetModule.id)}`;
});

init();
