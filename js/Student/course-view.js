const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const courseInstructor = document.getElementById("course-instructor");
const courseTas = document.getElementById("course-tas");
const courseName = document.getElementById("course-name");
const courseStudents = document.getElementById("course-students");

const courses = JSON.parse(localStorage.getItem("courses"));
const users = JSON.parse(localStorage.getItem("users"));

const courseCategory = document.getElementById("course-category");
const courseCategories = JSON.parse(localStorage.getItem("coursesCategories"));

const urlParams = new URLSearchParams(window.location.search);
const courseId = urlParams.get("id");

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


