const backToModuleButton = document.getElementById("back-to-module");
const lessonTitle = document.getElementById("lesson-title");
const lessonName = document.getElementById("lesson-name");
const lessonDescription = document.getElementById("lesson-description");
const lessonOrder = document.getElementById("lesson-order");
const lessonContent = document.getElementById("lesson-content");
const lessonResource = document.getElementById("lesson-resource");
const lessonCourse = document.getElementById("lesson-course");
const lessonModule = document.getElementById("lesson-module");

const completeLessonButton = document.getElementById("complete-lesson");
const progressStatus = document.getElementById("lesson-progress-status");

const urlParams = new URLSearchParams(window.location.search);
const moduleId = urlParams.get("moduleId");
const lessonId = urlParams.get("lessonId");

const user = JSON.parse(sessionStorage.getItem("profile"));

if (!user) {
  window.location.href = "../index.html";
} else {
  const lessons = JSON.parse(localStorage.getItem("lessons")) || [];
  const modules = JSON.parse(localStorage.getItem("modules")) || [];
  const courses = JSON.parse(localStorage.getItem("courses")) || [];
  const lessonProgress =
    JSON.parse(localStorage.getItem("lessonProgress")) || [];

  const lesson = lessons.find((item) => item.id == lessonId);
  const module = modules.find((item) => item.id == moduleId);

  if (!lesson || !module) {
    document.getElementById("content").textContent = "Lesson not found.";
  } else {
    const course = courses.find((item) => item.id == module.course_id);

    if (!course) {
      document.getElementById("content").textContent = "Course not found.";
    } else {
      backToModuleButton.href = `student-module-view.html?id=${moduleId}`;

      lessonTitle.textContent = lesson.title;
      lessonName.textContent = lesson.title;
      lessonDescription.textContent = lesson.description;
      lessonOrder.textContent = lesson.order;
      lessonContent.textContent = lesson.content;
      lessonCourse.textContent = course.name;
      lessonModule.textContent = module.title;

      lessonResource.href =
        lesson.resource_url || `student-module-view.html?id=${moduleId}`;

      const existingProgress = lessonProgress.find(
        (progress) =>
          progress.student_id === user.id && progress.lesson_id == lesson.id,
      );

      if (existingProgress?.is_completed) {
        completeLessonButton.disabled = true;
        completeLessonButton.textContent = "Completed";
        progressStatus.textContent = "You have completed this lesson.";
      }

      completeLessonButton.addEventListener("click", () => {
        const progress = lessonProgress.find(
          (item) => item.student_id === user.id && item.lesson_id == lesson.id,
        );

        if (progress) {
          progress.is_completed = true;
          progress.completed_at = new Date().toISOString();
        } else {
          lessonProgress.push({
            id: crypto.randomUUID(),
            student_id: user.id,
            course_id: course.id,
            lesson_id: lesson.id,
            is_completed: true,
            completed_at: new Date().toISOString(),
          });
        }

        localStorage.setItem("lessonProgress", JSON.stringify(lessonProgress));

        completeLessonButton.disabled = true;
        completeLessonButton.textContent = "Completed";
        progressStatus.textContent = "You have completed this lesson.";
      });
    }
  }
}
