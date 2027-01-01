const backToModuleButton = document.getElementById("back-to-module");
const lessonTitle = document.getElementById("lesson-title");
const lessonName = document.getElementById("lesson-name");
const lessonDescription = document.getElementById("lesson-description");
const lessonOrder = document.getElementById("lesson-order");
const lessonContent = document.getElementById("lesson-content");
const lessonResource = document.getElementById("lesson-resource");
const lessonCourse = document.getElementById("lesson-course");
const lessonModule = document.getElementById("lesson-module");

const urlParams = new URLSearchParams(window.location.search);
const moduleId = urlParams.get("moduleId");
const lessonId = urlParams.get("lessonId");
backToModuleButton.href = `student-module-view.html?id=${moduleId}`;

const lessons = JSON.parse(localStorage.getItem("lessons")).find(
  (lesson) => lesson.id == lessonId,
);
const modules = JSON.parse(localStorage.getItem("modules")).find(
  (module) => module.id == moduleId,
);
const courses = JSON.parse(localStorage.getItem("courses")).find(
  (course) => course.id == modules.course_id,
);
lessonTitle.textContent = lessons.title;
lessonName.textContent = lessons.title;
lessonDescription.textContent = lessons.description;
lessonOrder.textContent = lessons.order;
lessonContent.textContent = lessons.content;
lessonCourse.textContent = courses.name;
lessonModule.textContent = modules.title;

lessonResource.href =
  lessons.resource_url ||
  `student-lesson-view.html?moduleId=${moduleId}&&lessonId=${lessonId}`;
