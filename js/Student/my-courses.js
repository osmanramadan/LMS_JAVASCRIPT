const coursesContainer = document.getElementById("courses-container");
const categoriesDropdown = document.getElementById("categories-dropdown");
const coursesSearch = document.getElementById("courses-search");
const coursesInView = document.getElementById("course-in-view");
const profile = JSON.parse(sessionStorage.getItem("profile"));
const userId = profile ? profile.id : null;
const courses = JSON.parse(localStorage.getItem("courses"));
const modules = JSON.parse(localStorage.getItem("modules"));
const lessons = JSON.parse(localStorage.getItem("lessons"));
const lessonProgress = JSON.parse(localStorage.getItem("lessonProgress"));
const enrolledCourses = JSON.parse(localStorage.getItem("enrollments"));
const enrollBtn = document.getElementById("enroll-button");
const enrolledCourseIds = JSON.parse(localStorage.getItem("enrollments"))
  .filter(
    (enroll) =>
      enroll.student_id == userId &&
      (enroll.status == "active" || enroll.status == "pending"),
  )
  .map((enroll) => Number(enroll.course_id));

const publishedCourses = courses.filter(
  (course) =>
    enrolledCourseIds.includes(course.id) && course.status === "published",
);

let coursesCategories = JSON.parse(localStorage.getItem("coursesCategories"));
let users = JSON.parse(localStorage.getItem("users"));

window.addEventListener("load", () => {
  for (let i = 0; i < coursesCategories.length; i++) {
    const option = document.createElement("option");
    option.value = coursesCategories[i].id;
    option.textContent = coursesCategories[i].name;
    categoriesDropdown.appendChild(option);
  }

  displayCourses(publishedCourses);
});

const displayCourses = (courseList) => {
  coursesContainer.innerHTML = "";
  coursesInView.innerText = `${courseList.length} records in this view.`;

  if (courseList.length === 0) {
    coursesContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <i class="fa-solid fa-book-open"></i>
        </div>
        <h3>No Courses Found</h3>
        <p>We couldn't find any courses matching your search. Try another keyword or category.</p>
      </div>
    `;
  } else {
    for (let i = 0; i < courseList.length; i++) {
      const course = courseList[i];

      const courseModules = modules.filter(
        (module) =>
          module.course_id == course.id && module.status == "published",
      );

      const courseLessons = lessons.filter(
        (lesson) =>
          courseModules.some((module) => module.id == lesson.module_id) &&
          lesson.status == "published",
      );

      const completedLessons = lessonProgress.filter(
        (progress) =>
          progress.student_id == userId &&
          progress.course_id == course.id &&
          progress.is_completed,
      ).length;

      const progressPercentage =
        courseLessons.length > 0
          ? Math.round((completedLessons / courseLessons.length) * 100)
          : 0;

      const category = coursesCategories.find(
        (cat) => cat.id == course.categoryId,
      );

      const instructor = users.find((user) => user.id == course.instructor_id);
      const courseCard = document.createElement("article");
      courseCard.className = "card flush";

      courseCard.innerHTML = `
                <div class="course-cover tone-purple">
                  ${
                    course.course_img
                      ? `<img src="${course.course_img}" alt="${course.name}" class="course-cover-img">`
                      : `<i class="fa-solid fa-book-open"></i>`
                  }
              </div>
                <div class="course-body">
                  <div class="actions">
                    <span class="badge info">
                      <span class="badge-dot"></span>${category.name}</span
                    >
                    <span class="badge success">
                      <span class="badge-dot"></span>Enrolled</span
                    >
                  </div>
                  <h2 class="course-title">${course.name}</h2>
                  <p class="muted">
                    ${course.desc}
                  </p>
                  <p class="strong">${instructor ? `${instructor.firstname} ${instructor.lastname}` : ""}</p>
                  <div
                    class="progress"
                    role="progressbar"
                  >
                    <div
                      class="progress-fill"
                      style="width: ${progressPercentage}%"
                    ></div>
                  </div>
                  <a
                    href="student-course-view.html?id=${course.id}"
                    class="button"
                  >
                    Continue learning</a
                  >
                </div>
            `;

      coursesContainer.appendChild(courseCard);
    }
  }
};

const filterCourses = () => {
  const searchValue = coursesSearch.value.toLowerCase();
  const categoryId = categoriesDropdown.value;

  const filteredCourses = publishedCourses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchValue);

    const matchesCategory =
      categoryId === "all" || course.categoryId == Number(categoryId);

    return matchesSearch && matchesCategory;
  });

  displayCourses(filteredCourses);
};

coursesSearch.addEventListener("input", filterCourses);

categoriesDropdown.addEventListener("change", filterCourses);
