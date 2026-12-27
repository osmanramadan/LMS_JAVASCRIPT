const COURSES_KEY = "courses";
const currentTaId = 5;

const courseList = document.querySelector("#course-list");
const courseCount = document.querySelector("#course-count");

async function LoadCourses() {
    const SavedCourses = localStorage.getItem(COURSES_KEY);
    if (SavedCourses !== null) {
        const courses = JSON.parse(SavedCourses);
        if (!Array.isArray(courses)) {
            throw new Error("Saved courses must be listed")
        }
        return courses;
    }

    const response = await fetch("../../../data/courses.json");
    if (!response.ok) {
        throw new Error("Cannot load courses");
    }
    const courses = await response.json();

    if (!Array.isArray(courses)) {
        throw new Error("Couses must be listed");
    }
    localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
    return courses;
}

function createCourse(course) {
    const card = document.createElement("article");
    card.className = "card flush";

    const cover = document.createElement("div");
    cover.className = "course-cover tone-blue";

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-book-open";
    cover.append(icon);

    const body = document.createElement("div");
    body.className = "course-body";

    const title = document.createElement("h2");
    title.className = "course-title";
    title.textContent = course.name;

    const description = document.createElement("p");
    description.className = "muted";
    description.textContent = course.desc;

    const status = document.createElement("p");
    status.className = "strong";
    status.textContent = `Status: ${course.status}`;

    const dates = document.createElement("p");
    dates.className = "muted";
    dates.textContent = `${course.start_date} - ${course.end_date}`;

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "button";
    viewBtn.textContent = "view-course";

    viewBtn.addEventListener("click", () => {
        const courseId = encodeURIComponent(course.id);
        window.location.href = `../View-Courses/ta-course-view.html?courseId=${courseId}`;
    });

    body.append(title, description, status, dates, viewBtn);
    card.append(cover, body);

    return card;
}

function renderCourses(allCourses) {
    const assignedCourses = allCourses.filter(course => Array.isArray(course.taIds) &&
        course.taIds.some(id => String(id) === String(currentTaId)));
    courseList.replaceChildren();
    courseCount.textContent = `${assignedCourses.length} courses`;

    if (assignedCourses.length === 0) {
        const msg = document.createElement("p");
        msg.className = "muted";
        msg.textContent = "No Courses assigned";
        courseList.append(msg);
        return;
    }
    for (const course of assignedCourses) {
        courseList.append(createCourse(course));
    }
}

async function openAssignedCourses() {
    try {
        const courses = await LoadCourses();
        renderCourses(courses);
    } catch (error) {
        console.log(error);
        courseCount.textContent = "Cannot load courses"
    }
}

openAssignedCourses();