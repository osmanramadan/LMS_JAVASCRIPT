const coursesContainer = document.getElementById("courses-container");
const categoriesDropdown = document.getElementById("categories-dropdown");
const coursesSearch = document.getElementById("courses-search");
const coursesInView = document.getElementById("course-in-view");

let courses = JSON.parse(localStorage.getItem("courses"));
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

      const category = coursesCategories.find(
        (cat) => cat.id === course.categoryId,
      );

      const instructor = users.find((user) => user.id === course.instructor_id);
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
                  <span class="badge-dot"></span>
                  ${category ? category.name : ""}
                </span>
              </div>
      
              <h2 class="course-title">${course.name}</h2>
      
              <p class="muted">${course.desc}</p>
      
              <p class="strong">
                ${instructor ? `${instructor.firstname} ${instructor.lastname}` : ""}
              </p>
      
              <a href="student-course-view.html?id=${course.id}" class="button">
                View Course
              </a>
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
      categoryId === "all" || course.categoryId === Number(categoryId);

    return matchesSearch && matchesCategory;
  });

  displayCourses(filteredCourses);
};

const publishedCourses = courses.filter(
  (course) => course.status === "published",
);

coursesSearch.addEventListener("input", filterCourses);

categoriesDropdown.addEventListener("change", filterCourses);
