import {
    getCurrentInstructor,
    getOrSeed,
    getAuthorizedCourse,
} from "./permissions.js";

const courseSubtitle = document.getElementById("course-subtitle");
const courseTitle = document.getElementById("course-title");
const detailsGrid = document.getElementById("course-details-grid");
const detailsCard = document.getElementById("course-details-card");
const feedbackBox = document.getElementById("course-view-feedback");
const modulesBody = document.getElementById("course-modules-body");
const studentsBody = document.getElementById("course-students-body");

function showAccessDenied(message) {
    courseSubtitle.textContent = "Access denied";
    detailsCard.style.display = "none";

    feedbackBox.replaceChildren();
    const card = document.createElement("div");
    card.className = "card padded";

    const heading = document.createElement("h2");
    heading.className = "section-title";
    heading.textContent = "Access Denied";

    const text = document.createElement("p");
    text.className = "muted";
    text.textContent = message;

    card.append(heading, text);
    feedbackBox.appendChild(card);
}

function addDetail(label, value) {
    const box = document.createElement("div");
    const labelEl = document.createElement("span");
    labelEl.textContent = label;
    labelEl.className = "muted";
    const valueEl = document.createElement("p");
    valueEl.textContent = value;
    valueEl.className = "strong";

    box.append(labelEl, valueEl);
    detailsGrid.appendChild(box);

}

function renderEmptyRow(tbody, message) {
    tbody.replaceChildren();
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.className = "muted";
    cell.textContent = message;
    row.append(cell);
    tbody.appendChild(row);
}

function renderModules(courseModules, courseLessons, courseId) {
    modulesBody.replaceChildren();

    if (courseModules.length === 0) {
        renderEmptyRow(modulesBody, "No modules yet.");
        return;
    }

    courseModules.forEach((mod) => {
        const lessonCount = courseLessons.filter((lesson) => Number(lesson.module_id) === Number(mod.id)).length;
        const row = document.createElement('tr');
        const titleCell = document.createElement("td");
        titleCell.textContent = mod.title;

        const lessonsCell = document.createElement("td");
        lessonsCell.textContent = `${lessonCount} lessons`;
        const orderCell = document.createElement("td");
        orderCell.textContent = `Order ${mod.order}`;

        const actionCell = document.createElement("td");
        const link = document.createElement("a");
        link.className = "link";
        link.href = `instructor-course-content.html?courseId=${encodeURIComponent(courseId)}`;
        link.textContent = "Manage content";
        actionCell.appendChild(link);

        row.append(titleCell, lessonsCell, orderCell, actionCell);
        modulesBody.appendChild(row);
    });
}

function renderStudents(courseEnrollments, users, progresslist, courseLessons, courseId) {
    studentsBody.replaceChildren();

    if (courseEnrollments.length === 0) {
        renderEmptyRow(studentsBody, "No students enrolled yet.");
        return;
    }

    courseEnrollments.forEach((enrollment) => {
        const student = users.find((user) => Number(user.id) === Number(enrollment.student_id));
        const completed = progresslist.filter(
            (p) =>
                Number(p.course_id) === Number(courseId) &&
                Number(p.student_id) === Number(enrollment.student_id) &&
                p.is_completed === true
        ).length;
        const percent = courseLessons.length === 0 ? 0 : Math.round((completed / courseLessons.length) * 100);

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student ? `${student.firstname} ${student.lastname}` : `Student #${enrollment.student_id}`;

        const progressCell = document.createElement("td");
        progressCell.textContent = `${percent}%`;

        const statusCell = document.createElement("td");
        statusCell.textContent = enrollment.status;

        const actionCell = document.createElement("td");
        const link = document.createElement("a");
        link.className = "link";
        link.href = `instructor-enrollment-view.html?id=${encodeURIComponent(enrollment.id)}`;
        link.textContent = "View enrollment";
        actionCell.appendChild(link);

        row.append(nameCell, progressCell, statusCell, actionCell);
        studentsBody.appendChild(row);
    });
}

async function init() {
    const [users, courses, categories, modules, lessons, enrollments, progresslist] =
        await Promise.all([
            getOrSeed("users"),
            getOrSeed("courses"),
            getOrSeed("coursesCategories"),
            getOrSeed("modules"),
            getOrSeed("lessons"),
            getOrSeed("enrollments"),
            getOrSeed("lessonProgress")
        ]);

    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("id");
    const currentInstructor = getCurrentInstructor(users);
    const course = getAuthorizedCourse(courseId, currentInstructor, courses);
    if (!currentInstructor || !course) {
        showAccessDenied("This course is not assigned to your account.");
        return;
    }

    const category = categories.find((cat) => Number(cat.id) === Number(course.categoryId));

    const courseModules = modules.filter((mod) => Number(mod.course_id) === Number(courseId)).sort((a, b) => Number(a.order) - Number(b.order));

    const courseLessons = lessons.filter((lesson) => Number(lesson.course_id) === Number(courseId));

    const courseEnrollments = enrollments.filter((en) => Number(en.course_id) === Number(courseId));
    const taNames = Array.isArray(course.taIds) && course.taIds.length > 0 ? course.taIds.map((t) => {
        const ta = users.find((u) => Number(u.id) === Number(t));
        return ta ? `${ta.firstname} ${ta.lastname}` : `TA #${t}`;
    }).join(", ") : "None Assigned";
    courseSubtitle.textContent = course.name;
    courseTitle.textContent = course.name;
    detailsGrid.replaceChildren();
    addDetail("Description", course.desc || "-");
    addDetail("Category", category ? category.name : " uncategorized");
    addDetail("status", course.status === "published" ? "Published" : "Draft");

    addDetail("Instructor", `${currentInstructor.firstname}${" " + currentInstructor.lastname}`,);
    addDetail("Teaching Assistants", taNames);
    addDetail("Students enrolled", `${courseEnrollments.length}/ ${course.stud_mx_num ?? "-"}`);
    addDetail("Schedule", `${course.start_date || "-"} to ${course.end_date || "-"}`,);

    renderModules(courseModules, courseLessons, course.id);
    renderStudents(courseEnrollments, users, progresslist, courseLessons, course.id);

}

init();