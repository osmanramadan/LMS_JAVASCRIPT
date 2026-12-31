const currentTaId = 5;

async function loadCollection(storageKey, filePath) {
    const savedData = localStorage.getItem(storageKey);

    if (savedData !== null) {
        const data = JSON.parse(savedData);
        if (!Array.isArray(data)) {
            throw new Error(`${storageKey} must be listed`);
        }
        return data;
    }

    const response = await fetch(filePath);

    if (!response.ok) {
        throw new Error(`Cannot load ${filePath}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error(`${filePath} must be listed`);
    }
    localStorage.setItem(storageKey, JSON.stringify(data));
    return data;
}

function showError(msg) {
    document.querySelector("#course-name").textContent = msg;
    document.querySelector("#course-desc").textContent = "";
}


function renderStaff(course, users) {
    const instructor = users.find(function (user) {
        return String(user.id) === String(course.instructor_id);
    });

    const instructorName = document.querySelector("#staff-instructor");

    if (instructor) {
        instructorName.textContent =
            instructor.firstname + " " + instructor.lastname;
    } else {
        instructorName.textContent = "Not assigned";
    }

    const taList = document.querySelector("#course-tas");
    taList.replaceChildren();

    const taIds = Array.isArray(course.taIds) ? course.taIds : [];
    const tas = [];

    for (const taId of taIds) {
        const ta = users.find(function (user) {
            return String(user.id) === String(taId);
        });

        if (ta && String(ta.role).toLowerCase() === "ta") {
            tas.push(ta);
        }
    }

    if (tas.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No teaching assistants assigned";
        taList.append(item);
        return;
    }

    for (const ta of tas) {
        const item = document.createElement("li");
        item.textContent = ta.firstname + " " + ta.lastname;
        taList.append(item);
    }
}

function initTabs() {
    const tabs = document.querySelectorAll(".tabs .tab");
    const panels = document.querySelectorAll("[data-course-panel]");

    for (const tab of tabs) {
        tab.addEventListener("click", (event) => {
            const targetId = tab.getAttribute("href");
            if (!targetId || !targetId.startsWith("#")) return;
            const targetPanel = document.querySelector(targetId);
            if (!targetPanel) {
                event.preventDefault();
                return;
            }
            event.preventDefault();
            for (const t of tabs) {
                t.classList.toggle("active", t === tab);
            }
            for (const panel of panels) {
                panel.hidden = panel !== targetPanel;
            }
        });
    }
}

async function courseDetails() {
    try {
        const courseId = new URLSearchParams(window.location.search).get("courseId");
        if (!courseId) {
            throw new Error("No Selected Course");
        }

        const [courses, users, categories] = await Promise.all([
            loadCollection("courses", "../../../data/courses.json"),
            loadCollection("users", "../../../data/users.json"),
            loadCollection("coursesCategories", "../../../data/coursesCategories.json")
        ]);
        const course = courses.find(item => String(item.id) === String(courseId));
        if (!course) {
            throw new Error("Course not found");
        }
        const assignedTa = Array.isArray(course.taIds) && course.taIds.some(id => String(id) === String(currentTaId));
        if (!assignedTa) {
            throw new Error("Course not assigned to TA");
        }

        const instructor = users.find(item => String(item.id) === String(course.instructor_id));

        const category = categories.find(item => String(item.id) === String(course.categoryId));

        document.querySelector("#course-name").textContent = course.name;
        document.querySelector("#course-desc").textContent = course.desc || "No Description";
        document.querySelector("#course-category").textContent = category?.name || "Not Selected";
        document.querySelector("#course-status").textContent = course.status === "draft" ? "Draft" : course.status;

        document.querySelector("#course-instructor").textContent =
            instructor ? `${instructor.firstname} ${instructor.lastname}` : "Not Assigned";

        renderStaff(course, users);

    } catch (error) {
        console.log(error);
        showError(error.message);
    }
}

initTabs();
courseDetails();
