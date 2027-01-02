const userId = JSON.parse(sessionStorage.getItem("profile")).id;
const urlParams = new URLSearchParams(window.location.search);
const moduleId = urlParams.get("id");

const modules = JSON.parse(localStorage.getItem("modules"));
const lessons = JSON.parse(localStorage.getItem("lessons")).filter(
  (lesson) => lesson.module_id == moduleId,
);

const module = modules.find((m) => m.id == moduleId);

const moduleTitle = document.getElementById("module-title");
const moduleName = document.getElementById("module-name");
const moduleDescription = document.getElementById("module-description");
const courseTitle = document.getElementById("module-course");
const moduleOrder = document.getElementById("module-order");
const lessonsContainer = document.getElementById("lessons-container");
const backToCourseButton = document.getElementById("back-to-course");
const course = JSON.parse(localStorage.getItem("courses")).find(
  (c) => c.id == module.course_id,
);

const enrolledCourses = JSON.parse(localStorage.getItem("enrollments")) || [];
const enrolledBtn = document.getElementById("enroll-button");
const isEnrolled = enrolledCourses.some(
  (enroll) =>
    enroll.student_id === userId &&
    enroll.course_id == module.course_id &&
    ["active", "pending"].includes(enroll.status),
);

backToCourseButton.href = `student-course-view.html?id=${module.course_id}`;

if (module) {
  moduleTitle.textContent = module.title;
  moduleName.textContent = module.title;
  moduleDescription.textContent = module.description;
  courseTitle.textContent = course.name;
  moduleOrder.textContent = module.order;
}

const displayLessons = () => {
  lessonsContainer.innerHTML = "";
  if (lessons.length === 0) {
    lessonsContainer.innerHTML = `
        <div class="empty">
            <span class="empty-icon">
            <i class="fa-solid fa-file-lines"></i>
            </span>
            <p class="strong">No lessons available</p>
        </div>`;
  } else {
    lessonsContainer.innerHTML = `
        <table class="table">
                  <thead>
                    <tr>
                      <th>Lesson</th>
                      <th>Order</th>
                      <th>Description</th>
                      ${isEnrolled ? `<th>Actions</th>` : ``}
                    </tr>
                  </thead>
                  <tbody>
                    ${lessons.map(
                      (lesson) => `
                        <tr>
                      <td>${lesson.title}</td>
                      <td>${lesson.order}</td>
                      <td>${lesson.description}</td>
                      ${
                        isEnrolled
                          ? `<td>
                        <a
                          class="link"
                          href="student-lesson-view.html?lessonId=${lesson.id}&&moduleId=${moduleId}"
                          >View lesson</a
                        >
                      </td>`
                          : ""
                      }
                    </tr>
                        `,
                    )}
                  </tbody>
                </table>
      `;
  }
};

window.addEventListener("load", displayLessons);
