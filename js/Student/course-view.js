const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const courseInstructor = document.getElementById("course-instructor");
const courseTas = document.getElementById("course-tas");
const courseName = document.getElementById("course-name");
const courseStudents = document.getElementById("course-students");
const modulesContainer = document.getElementById("modules-container");

const userId = JSON.parse(sessionStorage.getItem("profile")).id;
const urlParams = new URLSearchParams(window.location.search);
const courseId = urlParams.get("id");

const enrolledCourses = JSON.parse(localStorage.getItem("enrollments")) || [];
const enrolledBtn = document.getElementById("enroll-button");
const isEnrolled = enrolledCourses.some(
  (enroll) =>
    enroll.student_id === userId &&
    enroll.course_id == courseId &&
    ["active", "pending"].includes(enroll.status),
);

const courses = JSON.parse(localStorage.getItem("courses"));
const users = JSON.parse(localStorage.getItem("users"));
const modules = JSON.parse(localStorage.getItem("modules")).filter(
  (module) => module.course_id == courseId && module.status === "published",
);
const lessons = JSON.parse(localStorage.getItem("lessons"));

const modulesWithLessonsCount = modules.map((module) => {
  return {
    ...module,
    lessonsCount: lessons.filter(
      (lesson) =>
        lesson.module_id === module.id && lesson.status === "published",
    ).length,
  };
});

const courseCategory = document.getElementById("course-category");
const courseCategories = JSON.parse(localStorage.getItem("coursesCategories"));

const course = courses.find((c) => c.id == courseId);

if (course) {
  const instructor = users.find((user) => user.id === course.instructor_id);

  const courseTAs = users.filter((user) => course.taIds.includes(user.id));

  const category = courseCategories.find((cat) => cat.id === course.categoryId);

  courseTitle.textContent = course.name;
  courseDescription.textContent = course.desc;

  courseInstructor.textContent = instructor
    ? `${instructor.firstname} ${instructor.lastname}`
    : "Unknown Instructor";

  courseTas.textContent = courseTAs.length
    ? courseTAs.map((ta) => `${ta.firstname} ${ta.lastname}`).join(", ")
    : "No TAs assigned";

  courseCategory.textContent = category.name;

  courseName.textContent = course.name;
  courseStudents.innerText = course.stud_nums_now;
}

if (isEnrolled) {
  enrolledBtn.style.display = "none";
}

const displayModules = () => {
  if (modulesWithLessonsCount.length === 0) {
    modulesContainer.innerHTML = `
      <div class="empty">
        <span class="empty-icon">
          <i class="fa-solid fa-file-lines"></i>
        </span>
        <p class="strong">No modules available</p>
        <p class="muted">
          This course does not have any modules yet.
        </p>
      </div>`;
  } else {
    modulesContainer.innerHTML = `
      <table class="table">
        <thead>
          <tr>
            <th>Module</th>
            <th>description</th>
            <th>Lessons</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${modulesWithLessonsCount
            .map(
              (module) => `
            <tr>
              <td>${module.title}</td>
                <td>${module.description}</td>
              <td>${module.lessonsCount} lessons</td>
              <td>
                <a class="link" href="student-module-view.html?id=${module.id}">
                  View module
                </a>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>`;
  }
};

const enrollInCourse = () => {
  const newEnrollment = {
    id: crypto.randomUUID(),
    student_id: userId,
    course_id: courseId,
    enrolled_at: new Date().toISOString(),
    status: "pending",
  };

  enrolledCourses.push(newEnrollment);
  localStorage.setItem("enrollments", JSON.stringify(enrolledCourses));
};

enrolledBtn.addEventListener("click", () => {
  enrollInCourse();
  enrolledBtn.disabled = true;
  enrolledBtn.style.display = "none";
  alert("Your enrollment request has been submitted successfully!");
});

window.addEventListener("load", displayModules);
