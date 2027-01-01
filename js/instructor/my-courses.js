// مؤقتاً لحين ما ينتهي زميلك من الـ Auth ويحفظ بيانات المستخدم في sessionStorage باسم "profile"
// (نفس المفتاح المستخدم في js/app.js)
function getCurrentInstructorId() {
  const savedProfile = sessionStorage.getItem("profile");
  if (savedProfile) {
    try {
      const profile = JSON.parse(savedProfile);
      if (profile && profile.id !== undefined && profile.id !== null) {
        return Number(profile.id);
      }
    } catch {}
  }

  return 2;
}

function getCurrentInstructor(allUsers) {
  const instructorId = getCurrentInstructorId();
  return (
    allUsers.find(
      (user) =>
        Number(user.id) === instructorId &&
        user.role === "Instructor" &&
        user.is_active === true,
    ) || null
  );
}

const COVER_TONES = [
  "tone-blue",
  "tone-purple",
  "tone-teal",
  "tone-gold",
  "tone-sky",
];

const coursesContainer = document.getElementById("courses-container");
const coursesCount = document.getElementById("courses-count");
const searchInput = document.getElementById("courses-search");
const categoryFilter = document.getElementById("category-filter");
const statusFilter = document.getElementById("status-filter");
const dateFilter = document.getElementById("date-filter");

let currentInstructor = null;
let assignedCourses = [];
let categories = [];

function createBadge(text, variant) {
  const badge = document.createElement("span");
  badge.className = `badge ${variant}`;
  const dot = document.createElement("span");
  dot.className = "badge-dot";
  badge.append(dot, document.createTextNode(text));
  return badge;
}

function renderMessage(title, message) {
  coursesContainer.replaceChildren();
  const empty = document.createElement("div");
  empty.className = "empty-state";

  const iconBox = document.createElement("div");
  iconBox.className = "empty-icon";
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-book-open";
  iconBox.appendChild(icon);

  const h3 = document.createElement("h3");
  h3.textContent = title;

  const p = document.createElement("p");
  p.textContent = message;

  empty.append(iconBox, h3, p);
  coursesContainer.appendChild(empty);
}

function displayCourses(list) {
  coursesContainer.replaceChildren();

  if (!currentInstructor) {
    coursesCount.textContent = "Access denied.";
    renderMessage(
      "Access Denied",
      "You must be signed in as an active Instructor to view your courses.",
    );
    return;
  }

  coursesCount.textContent = `${list.length} records in this view.`;

  if (list.length === 0) {
    renderMessage(
      "No Courses Found",
      "No assigned courses match your current search or filters.",
    );
    return;
  }

  list.forEach((course, index) => {
    const category = categories.find(
      (cat) => Number(cat.id) === Number(course.categoryId),
    );

    const card = document.createElement("article");
    card.className = "card flush";

    const cover = document.createElement("div");
    cover.className = `course-cover ${COVER_TONES[index % COVER_TONES.length]}`;
    if (course.course_img) {
      const img = document.createElement("img");
      img.src = course.course_img;
      img.alt = course.name;
      cover.appendChild(img);
    } else {
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-book-open";
      cover.appendChild(icon);
    }

    const body = document.createElement("div");
    body.className = "course-body";

    const badges = document.createElement("div");
    badges.className = "actions";
    badges.appendChild(
      createBadge(category ? category.name : "Uncategorized", "info"),
    );
    badges.appendChild(
      createBadge(
        course.status === "published" ? "Published" : "Draft",
        course.status === "published" ? "success" : "warning",
      ),
    );

    const title = document.createElement("h2");
    title.className = "course-title";
    title.textContent = course.name;

    const desc = document.createElement("p");
    desc.className = "muted";
    desc.textContent = course.desc;

    const instructorName = document.createElement("p");
    instructorName.className = "strong";
    instructorName.textContent = `${currentInstructor.firstname} ${currentInstructor.lastname}`;

    const viewLink = document.createElement("a");
    viewLink.href = `instructor-course-view.html?id=${encodeURIComponent(course.id)}`;
    viewLink.className = "button";
    viewLink.textContent = "View course";

    body.append(badges, title, desc, instructorName, viewLink);
    card.append(cover, body);
    coursesContainer.appendChild(card);
  });
}

function filterCourses() {
  const search = searchInput.value.trim().toLowerCase();
  const catId = categoryFilter.value;
  const status = statusFilter.value;
  const fromDate = dateFilter.value;

  const filtered = assignedCourses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(search);
    const matchesCategory =
      !catId || Number(course.categoryId) === Number(catId);
    const matchesStatus = !status || course.status === status;
    const matchesDate =
      !fromDate || (course.start_date && course.start_date >= fromDate);
    return matchesSearch && matchesCategory && matchesStatus && matchesDate;
  });

  displayCourses(filtered);
}

async function getOrSeed(key) {
  const saved = localStorage.getItem(key);
  if (saved !== null) {
    return JSON.parse(saved) || [];
  }
  const res = await fetch(`../data/${key}.json`);
  const data = await res.json();
  if (localStorage.getItem(key) === null) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  return Array.isArray(data) ? data : [];
}

window.addEventListener("load", async () => {
  const [allUsers, allCourses, allCategories] = await Promise.all([
    getOrSeed("users"),
    getOrSeed("courses"),
    getOrSeed("coursesCategories"),
  ]);
  categories = allCategories;

  currentInstructor = getCurrentInstructor(allUsers);

  assignedCourses = currentInstructor
    ? allCourses.filter(
        (course) =>
          Number(course.instructor_id) === Number(currentInstructor.id),
      )
    : [];

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = String(cat.id);
    option.textContent = cat.name;
    categoryFilter.appendChild(option);
  });

  displayCourses(assignedCourses);
});

searchInput.addEventListener("input", filterCourses);
categoryFilter.addEventListener("change", filterCourses);
statusFilter.addEventListener("change", filterCourses);
dateFilter.addEventListener("change", filterCourses);
