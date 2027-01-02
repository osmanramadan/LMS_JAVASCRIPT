(function () {
  const role = location.pathname.toLowerCase().includes("/admin/")
    ? "admin"
    : location.pathname.toLowerCase().includes("/instructor/")
      ? "instructor"
      : location.pathname.toLowerCase().includes("/ta/")
        ? "ta"
        : "student";
  const entities = [
    "user",
    "course",
    "category",
    "module",
    "lesson",
    "resource",
    "assignment",
    "exam",
    "question",
    "announcement",
    "enrollment",
    "submission",
    "result",
  ];
  const taViewPaths = {
    course: "Courses/View-Courses/ta-course-view.html",
    module: "Courses/View-Courses/Modules/ta-module-view.html",
    lesson: "Courses/View-Courses/Lessons/ta-lesson-view.html",
    resource: "Courses/View-Courses/Resources/ta-resource-view.html",
    exam: "Courses/View-Courses/Exams/ta-exam-view.html",
    question: "Courses/View-Courses/Exams/Questions/ta-question-view.html",
    result: "Courses/View-Courses/Exams/Results/ta-result-view.html",
    announcement: "Announcements/View-Announcements/ta-announcement-view.html",
    enrollment: "Students/View-Enrollments/ta-enrollment-view.html",
    assignment: "Submissions/View-Assignments/ta-assignment-view.html",
    submission: "Submissions/View-Submissions/ta-submission-view.html",
  };
  const route = (entity, mode) => {
    if (role === "ta" && mode === "view" && taViewPaths[entity]) {
      const idx = location.pathname.toLowerCase().lastIndexOf("/ta/");
      return location.pathname.slice(0, idx + 4) + taViewPaths[entity];
    }
    return role + "-" + entity + "-" + mode + ".html";
  };
  document.querySelectorAll("form[data-demo-form]").forEach((form) =>
    form.addEventListener("submit", (e) => {
      if (!form.reportValidity()) return;
      e.preventDefault();
      alert("Changes validated. This demo does not save data.");
    }),
  );
  document.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const text = button.textContent.trim().toLowerCase();
    if (button.matches("[data-question-add]")) {
      questionDialog();
      return;
    }
    if (button.matches("[data-question-edit]")) {
      questionDialog(button.closest("tr"));
      return;
    }
    if (button.matches("[data-question-delete]")) {
      button.closest("tr").remove();
      return;
    }
    if (button.matches("[data-add-question]")) {
      questionDialog();
      return;
    }
    if (button.matches("[data-exam-preview]")) {
      openForm("Exam preview");
      return;
    }
    if (button.matches("[data-start-exam]")) {
      openForm("Take exam");
      return;
    }
    if (button.matches("[data-submit-assignment]")) {
      openForm("Submit assignment");
      return;
    }
    if (button.matches("[data-review-submission]")) {
      openForm("Review and grade");
      return;
    }
    if (button.matches("[data-create-lesson]")) {
      openForm("Create lesson");
      return;
    }
    if (text === "view" || text === "edit") {
      const path = location.pathname.toLowerCase();
      let entity = entities.find((x) => path.includes(x));
      if (!entity) {
        entity = {
          "admin-course-management": "course",
          "admin-user-management": "user",
          "admin-enrollments": "enrollment",
          "admin-announcements": "announcement",
          "instructor-assignments": "assignment",
          "instructor-exams": "exam",
          "instructor-course-content": "lesson",
          "ta-submissions": "submission",
          "student-assignments": "assignment",
          "student-exams": "exam",
          "student-my-grades": "result",
          "student-explore-courses": "course",
          "student-my-courses": "course",
        }[path.split("/").pop().replace(".html", "")];
      }
      if (entity) {
        location.href = route(entity, text);
        return;
      }
    }
    if (/^(add|create)\b/i.test(text)) {
      openForm(text.replace(/^(add|create)\s*/i, ""));
      return;
    }
    if (text === "categories") {
      location.href = "admin-category-view.html";
      return;
    }
    if (/delete|deactivate|activate|enroll/i.test(text)) {
      openConfirm(text);
      return;
    }
    if (text === "edit profile") {
      openForm("Profile");
      return;
    }
    if (text === "submit assignment") {
      openForm("Submit assignment");
      return;
    }
    if (text === "review" || text === "grade") {
      openForm("Review and grade");
      return;
    }
    if (text === "preview") {
      openForm("Exam preview");
      return;
    }
    if (text === "start exam") {
      openForm("Take exam");
      return;
    }
  });
  function dialog(title, inner, action = "Confirm") {
    const d = document.createElement("dialog");
    d.className = "modal-dialog";
    d.innerHTML =
      '<div class="modal-head"><h2 class="section-title">' +
      title +
      '</h2><button class="icon-button close-dialog" type="button"><i class="fa-solid fa-xmark"></i></button></div><form method="dialog" class="modal-body">' +
      inner +
      '<div class="modal-actions"><button class="button" value="cancel">Cancel</button><button class="button primary" value="ok">' +
      action +
      "</button></div></form>";
    document.body.append(d);
    d.addEventListener("close", () => d.remove());
    d.querySelector(".close-dialog").onclick = () => d.close();
    d.showModal();
  }
  function openConfirm(t) {
    dialog(
      t[0].toUpperCase() + t.slice(1),
      " <p>Are you sure you want to " + t + " this record?</p>",
    );
  }
  function inferEntity(kind) {
    const key = (location.pathname.split("/").pop() || "")
      .replace(".html", "")
      .toLowerCase();
    const explicit = kind.toLowerCase();
    const found = entities.find(
      (entity) => explicit.includes(entity) || key.includes(entity),
    );
    if (found) return found;
    return (
      {
        "admin-course-management": "course",
        "admin-user-management": "user",
        "admin-announcements": "announcement",
        "admin-enrollments": "enrollment",
        "ta-submissions": "submission",
        "student-my-grades": "result",
        "instructor-course-content": "module",
        "instructor-assignments": "assignment",
        "instructor-exams": "exam",
        "ta-submissions": "submission",
        "student-explore-courses": "course",
        "student-assignments": "assignment",
        "student-exams": "exam",
      }[key] || "course"
    );
  }
  function inputField(
    label,
    type = "text",
    required = true,
    options = null,
    multiple = false,
  ) {
    const name = label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (options)
      return (
        '<label class="label">' +
        label +
        '<select class="input" name="' +
        name +
        '" ' +
        (required ? "required " : "") +
        (multiple ? "multiple " : "") +
        ">" +
        options
          .map((o) => '<option value="' + o + '">' + o + "</option>")
          .join("") +
        "</select></label>"
      );
    if (type === "textarea")
      return (
        '<label class="label">' +
        label +
        '<textarea class="input" name="' +
        name +
        '" rows="4" ' +
        (required ? "required" : "") +
        "></textarea></label>"
      );
    return (
      '<label class="label">' +
      label +
      '<input class="input" name="' +
      name +
      '" type="' +
      type +
      '" ' +
      (required ? "required" : "") +
      "></label>"
    );
  }
  function openForm(kind) {
    let entity = inferEntity(kind);
    const schemas = {
      user: [
        ["Full name"],
        ["Email", "email"],
        ["Password", "password"],
        [
          "Role",
          "select",
          true,
          ["Administrator", "Instructor", "Teaching Assistant", "Student"],
        ],
        ["Status", "select", true, ["Active", "Inactive"]],
      ],
      course: [
        ["Title"],
        ["Description", "textarea"],
        ["Category"],
        ["Thumbnail URL", "url", false],
        ["Status", "select", true, ["Published", "Draft"]],
        ["Instructor"],
        [
          "Teaching assistants",
          "select",
          false,
          ["Jordan Lee", "Avery Kim", "Noah Smith"],
          true,
        ],
        ["Allow TAs to save draft grades", "select", true, ["No", "Yes"]],
      ],
      category: [["Name"]],
      module: [
        ["Title"],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        ["Description", "textarea"],
        ["Order", "number"],
      ],
      lesson: [
        ["Title"],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        [
          "Module",
          "select",
          true,
          ["Foundations of Data", "Data Visualization"],
        ],
        ["Description", "textarea"],
        ["Content", "textarea"],
        ["Resource URL", "url", false],
        ["Order", "number"],
      ],
      resource: [
        ["Name"],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        [
          "Lesson",
          "select",
          true,
          ["Exploratory Data Analysis", "User Research Basics"],
        ],
        ["Type", "select", true, ["Article", "Video", "Document", "Other"]],
        ["URL", "url"],
      ],
      assignment: [
        ["Title"],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        ["Description", "textarea"],
        ["Due date", "date"],
        ["Maximum grade", "number"],
        ["Instructions", "textarea"],
        ["Resource URL", "url", false],
      ],
      exam: [
        ["Title"],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        ["Description", "textarea"],
        ["Duration (minutes)", "number"],
        ["Available from", "datetime-local"],
        ["Available until", "datetime-local"],
        ["Total marks", "number"],
        ["Passing score", "number"],
        ["Attempts", "number"],
      ],
      announcement: [
        ["Title"],
        ["Description", "textarea"],
        [
          "Audience",
          "select",
          true,
          [
            "Everyone",
            "Students",
            "Instructors",
            "Teaching Assistants",
            "Enrolled students",
          ],
        ],
        [
          "Target course",
          "select",
          false,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        ["Publication date", "date"],
        ["Status", "select", true, ["Published", "Draft"]],
      ],
      enrollment: [
        [
          "Student",
          "select",
          true,
          ["Sophie Chen", "Daniel Kim", "Amira Hassan"],
        ],
        [
          "Course",
          "select",
          true,
          ["Introduction to Data Science", "UX Design Fundamentals"],
        ],
        ["Enrollment date", "date"],
        ["Status", "select", true, ["Active", "Completed", "Withdrawn"]],
      ],
      result: [
        ["Student", "select", true, ["Sophie Chen", "Daniel Kim"]],
        ["Exam", "select", true, ["Foundations Checkpoint"]],
        ["Date", "date"],
        ["Score", "number"],
        ["Status", "select", true, ["Draft", "Published"]],
      ],
    };
    if (kind === "Profile")
      schemas.profile = [
        ["Full name"],
        ["Email", "email"],
        ["Current password", "password", false],
        ["New password", "password", false],
      ];
    let fields = schemas[entity] || schemas.course;
    if (kind === "Profile") {
      entity = "profile";
      fields = schemas.profile;
    }
    if (kind === "Submit assignment")
      fields = [
        ["Answer", "textarea"],
        ["Attachment URL", "url", false],
      ];
    if (kind === "Review and grade")
      fields = [
        ["Grade", "number"],
        ["Feedback", "textarea", false],
      ];
    if (kind === "Take exam") fields = [];
    if (kind === "Exam preview") fields = [];
    if (entity === "announcement" && role === "instructor")
      fields = fields.map((field) =>
        field[0] === "Target course"
          ? [
              "Target course",
              "select",
              true,
              ["Introduction to Data Science", "UX Design Fundamentals"],
            ]
          : field,
      );
    const d = document.createElement("dialog");
    d.className = "modal-dialog";
    const inner = fields
      .map(([label, type, required, options, multiple]) =>
        inputField(
          label,
          type || "text",
          required !== false,
          options,
          multiple,
        ),
      )
      .join("");
    let extra = "";
    if (kind === "Exam preview")
      extra =
        '<p class="strong">Foundations Checkpoint</p><p>60 minutes · 5 questions · 100 total marks</p><p>Sample question: Which method summarizes a dataset?</p>';
    if (kind === "Take exam")
      extra =
        '<p>Question 1 of 5 · Time remaining: 60:00</p><div class="progress"><div class="progress-fill" style="width:20%"></div></div><h3 class="section-title">Which method summarizes a dataset?</h3><label><input type="radio" name="exam-answer" value="Descriptive statistics" required> Descriptive statistics</label><label><input type="radio" name="exam-answer" value="Inferential statistics"> Inferential statistics</label><label><input type="radio" name="exam-answer" value="Data indexing"> Data indexing</label><label><input type="radio" name="exam-answer" value="Data encryption"> Data encryption</label>';
    const actions =
      kind === "Review and grade"
        ? role === "ta"
          ? '<button class="button" type="button" data-modal-cancel>Cancel</button><button class="button primary" type="button" data-draft>Save feedback</button>'
          : '<button class="button" type="button" data-modal-cancel>Cancel</button><button class="button" type="button" data-draft>Save draft</button><button class="button primary" type="button" data-publish>Publish</button>'
        : kind === "Take exam"
          ? '<button class="button" type="button" data-modal-cancel>Cancel</button><button class="button" type="button">Previous</button><button class="button" type="button">Next</button><button class="button primary" type="submit">Submit exam</button>'
          : '<button class="button" type="button" data-modal-cancel>Cancel</button><button class="button primary" type="submit">Save</button>';
    d.innerHTML =
      '<div class="modal-head"><h2 class="section-title">' +
      kind +
      '</h2><button type="button" class="icon-button close-dialog"><i class="fa-solid fa-xmark"></i></button></div><form class="modal-body entity-modal-form">' +
      extra +
      inner +
      '<div class="modal-actions">' +
      actions +
      "</div></form>";
    document.body.append(d);
    const form = d.querySelector("form");
    d.addEventListener("close", () => d.remove());
    d.querySelector(".close-dialog").onclick = () => d.close();
    d.querySelector("[data-modal-cancel]").onclick = () => d.close();
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      alert(
        kind === "Review and grade"
          ? "Grade validated. Use Publish when ready."
          : "Form validated. This demo does not save data.",
      );
      d.close();
    });
    d.showModal();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-draft],[data-publish]")) {
      alert(
        e.target.closest("[data-publish]")
          ? "Grade published."
          : "Draft grade saved.",
      );
    }
  });
  function questionDialog(row) {
    const old = row
      ? {
          text: row.cells[0].textContent,
          type: row.cells[1].textContent,
          answer: row.cells[2].textContent,
          marks: row.cells[3].textContent,
        }
      : null;
    const d = document.createElement("dialog");
    d.className = "modal-dialog";
    d.innerHTML =
      '<div class="modal-head"><h2 class="section-title">' +
      (row ? "Edit question" : "Add question") +
      '</h2><button type="button" class="icon-button close-dialog"><i class="fa-solid fa-xmark"></i></button></div><form class="modal-body question-form"><label class="label">Question text<textarea class="input" name="questionText" required rows="3"></textarea></label><label class="label">Question type<select class="input" name="questionType"><option>Multiple Choice</option><option>True-False</option><option>Short Answer</option></select></label><div class="question-options"></div><label class="label">Marks<input class="input" name="questionMarks" type="number" min="1" step="1" required></label><div class="modal-actions"><button class="button" type="button" data-question-cancel>Cancel</button><button class="button primary" type="submit">Save question</button></div></form>';
    document.body.append(d);
    const form = d.querySelector("form"),
      type = form.elements.questionType,
      opts = d.querySelector(".question-options");
    function drawOptions() {
      const value = type.value;
      if (value === "Multiple Choice") {
        opts.innerHTML =
          '<span class="strong">Answer options</span><div class="question-choice"><input class="input" name="option" required><input type="radio" name="correctChoice" value="0" required></div><div class="question-choice"><input class="input" name="option" required><input type="radio" name="correctChoice" value="1"></div><div class="question-choice"><input class="input" name="option" required><input type="radio" name="correctChoice" value="2"></div><div class="question-choice"><input class="input" name="option" required><input type="radio" name="correctChoice" value="3"></div><p class="muted">Select the radio beside the correct option.</p>';
      } else if (value === "True-False") {
        opts.innerHTML =
          '<label class="label">Correct answer<select class="input" name="correctAnswer"><option>True</option><option>False</option></select></label>';
      } else {
        opts.innerHTML =
          '<label class="label">Accepted correct answer<input class="input" name="correctAnswer" required></label>';
      }
    }
    type.addEventListener("change", drawOptions);
    drawOptions();
    if (old) {
      form.elements.questionText.value = old.text;
      form.elements.questionType.value = old.type;
      drawOptions();
      form.elements.questionMarks.value = old.marks;
      if (old.type === "Multiple Choice") {
        const cells = old.text.split("|||");
        void cells;
        form
          .querySelectorAll('[name="option"]')
          .forEach(
            (input, i) =>
              (input.value = (row.dataset.options || "").split("|")[i] || ""),
          );
        const radios = form.querySelectorAll('[name="correctChoice"]');
        radios.forEach(
          (r) => (r.checked = (row.dataset.correctIndex || "0") === r.value),
        );
      } else form.elements.correctAnswer.value = old.answer;
    }
    form.elements.questionType.addEventListener("change", () => {});
    d.querySelector(".close-dialog").onclick = () => d.close();
    d.querySelector("[data-question-cancel]").onclick = () => d.close();
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const q = form.elements.questionText.value.trim(),
        t = form.elements.questionType.value,
        m = form.elements.questionMarks.value;
      let answer,
        options = [];
      if (t === "Multiple Choice") {
        options = [...form.querySelectorAll('[name="option"]')].map((x) =>
          x.value.trim(),
        );
        const idx = form.querySelector('[name="correctChoice"]:checked').value;
        answer = options[idx];
      } else answer = form.elements.correctAnswer.value.trim();
      let target = row;
      if (!target) {
        target = document.createElement("tr");
        document.querySelector("[data-question-list]").append(target);
      }
      target.dataset.options = options.join("|");
      target.dataset.correctIndex =
        t === "Multiple Choice"
          ? form.querySelector('[name="correctChoice"]:checked').value
          : "";
      target.innerHTML =
        '<td></td><td></td><td></td><td></td><td class="right"><button class="button ghost" type="button" data-question-edit>Edit</button><button class="button ghost" type="button" data-question-delete>Delete</button></td>';
      target.cells[0].textContent = q;
      target.cells[1].textContent = t;
      target.cells[2].textContent = answer;
      target.cells[3].textContent = m;
      d.close();
    });
    d.addEventListener("close", () => d.remove());
    d.addEventListener("click", (e) => {
      if (e.target === d) d.close();
    });
    d.showModal();
  }
})();

// Load seed data into localStorage

const dataBaseUrl = document.currentScript?.src
  ? new URL("../data/", document.currentScript.src).href
  : "../data/";

const fetchUsers = () =>
  fetch(`${dataBaseUrl}users.json`).then((res) => res.json());
const fetchCourses = () =>
  fetch(`${dataBaseUrl}courses.json`).then((res) => res.json());
const fetchAssignments = () =>
  fetch(`${dataBaseUrl}assignments.json`).then((res) => res.json());
const fetchCertificates = () =>
  fetch(`${dataBaseUrl}certificates.json`).then((res) => res.json());
const fetchCoursesCategories = () =>
  fetch(`${dataBaseUrl}coursesCategories.json`).then((res) => res.json());
const fetchEnrollments = () =>
  fetch(`${dataBaseUrl}enrollments.json`).then((res) => res.json());
const fetchAnnouncements = () =>
  fetch(`${dataBaseUrl}announcements.json`).then((res) => res.json());
const fetchExamAttempts = () =>
  fetch(`${dataBaseUrl}examAttempts.json`).then((res) => res.json());
const fetchExams = () =>
  fetch(`${dataBaseUrl}exams.json`).then((res) => res.json());
const fetchLessonProgress = () =>
  fetch(`${dataBaseUrl}lessonProgress.json`).then((res) => res.json());
const fetchLessons = () =>
  fetch(`${dataBaseUrl}lessons.json`).then((res) => res.json());
const fetchModules = () =>
  fetch(`${dataBaseUrl}modules.json`).then((res) => res.json());
const fetchNotifications = () =>
  fetch(`${dataBaseUrl}notifications.json`).then((res) => res.json());
const fetchQuestions = () =>
  fetch(`${dataBaseUrl}questions.json`).then((res) => res.json());
const fetchSubmissions = () =>
  fetch(`${dataBaseUrl}submissions.json`).then((res) => res.json());

window.addEventListener("load", async () => {
  const users = await fetchUsers();
  const courses = await fetchCourses();
  const assignments = await fetchAssignments();
  const certificates = await fetchCertificates();
  const coursesCategories = await fetchCoursesCategories();
  const enrollments = await fetchEnrollments();
  const announcements = await fetchAnnouncements();
  const examAttempts = await fetchExamAttempts();
  const exams = await fetchExams();
  const lessonProgress = await fetchLessonProgress();
  const lessons = await fetchLessons();
  const modules = await fetchModules();
  const notifications = await fetchNotifications();
  const questions = await fetchQuestions();
  const submissions = await fetchSubmissions();

  if (!localStorage.getItem("users"))
    localStorage.setItem("users", JSON.stringify(users));
  if (!localStorage.getItem("courses"))
    localStorage.setItem("courses", JSON.stringify(courses));
  if (!localStorage.getItem("assignments"))
    localStorage.setItem("assignments", JSON.stringify(assignments));
  if (!localStorage.getItem("certificates"))
    localStorage.setItem("certificates", JSON.stringify(certificates));
  if (!localStorage.getItem("coursesCategories"))
    localStorage.setItem(
      "coursesCategories",
      JSON.stringify(coursesCategories),
    );
  if (!localStorage.getItem("enrollments"))
    localStorage.setItem("enrollments", JSON.stringify(enrollments));
  if (!localStorage.getItem("announcements"))
    localStorage.setItem("announcements", JSON.stringify(announcements));
  if (!localStorage.getItem("examAttempts"))
    localStorage.setItem("examAttempts", JSON.stringify(examAttempts));
  if (!localStorage.getItem("exams"))
    localStorage.setItem("exams", JSON.stringify(exams));
  if (!localStorage.getItem("lessonProgress"))
    localStorage.setItem("lessonProgress", JSON.stringify(lessonProgress));
  if (!localStorage.getItem("lessons"))
    localStorage.setItem("lessons", JSON.stringify(lessons));
  if (!localStorage.getItem("modules"))
    localStorage.setItem("modules", JSON.stringify(modules));
  if (!localStorage.getItem("notifications"))
    localStorage.setItem("notifications", JSON.stringify(notifications));
  if (!localStorage.getItem("questions"))
    localStorage.setItem("questions", JSON.stringify(questions));
  if (!localStorage.getItem("submissions"))
    localStorage.setItem("submissions", JSON.stringify(submissions));
});

const currentDate = new Date().toLocaleString("en-EG", {
                        timeZone: "Africa/Cairo",
                        year:"numeric",
                        month:"numeric",
                        day:"numeric",
                        hour:"numeric",
                        minute:"2-digit",
});


let currentDateElements = document.getElementsByClassName("current-date");

for (let element of currentDateElements) {
  element.innerText = currentDate;
}

const dotUnread = document.getElementsByClassName("dot-unread");
let userId = null;
try {
  const savedProfile = sessionStorage.getItem("profile");
  const profile = savedProfile ? JSON.parse(savedProfile) : null;
  userId = profile && profile.id !== undefined ? profile.id : null;
} catch {
  userId = null;
}

let savedNotifications = [];
try {
  const rawNotifications = localStorage.getItem("notifications");
  const parsedNotifications = rawNotifications
    ? JSON.parse(rawNotifications)
    : [];
  savedNotifications = Array.isArray(parsedNotifications)
    ? parsedNotifications
    : [];
} catch {
  savedNotifications = [];
}

const notifications =
  userId === null
    ? []
    : savedNotifications.filter((n) => n.student_id == userId);

const unread = notifications.filter((not) => not.is_read === false);

if (unread.length === 0) {
  for (let i = 0; i < dotUnread.length; i++) {
    dotUnread[i].style.display = "none";
  }
}
