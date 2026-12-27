# LMS JavaScript Front-End

A Learning Management System (LMS) front-end project built using **HTML, CSS, and Vanilla JavaScript**. The application provides separate workspaces for four user roles: Administrator, Instructor, Teaching Assistant, and Student.

The project demonstrates role-based interfaces, course management, learning workflows, and client-side data handling without requiring a framework, build step, or package installation.

## Features

### 1. Administrator Workspace

- **Dashboard:** View an overview of the LMS.
- **User Management:** View, add, edit, and delete users.
- **Course Management:** Manage courses and their information.
- **Category Management:** Organize courses into categories.
- **Enrollment Management:** View and manage student enrollments.
- **Announcements:** Create, view, and manage announcements.
- **Reports:** Access system reports and statistics.
- **System Activity:** Review system activity.
- **Backup & Restore:** Access backup and restore interface.
- **Settings:** Manage application settings.

### 2. Instructor Workspace

- **Dashboard:** View assigned courses and teaching activities.
- **Course Management:** View and manage assigned course information.
- **Modules & Lessons:** Organize course content into modules and lessons.
- **Assignments:** Create and manage assignments.
- **Exams:** Create and manage exams.
- **Questions:** Add and manage exam questions.
- **Grading:** Review student work and provide grades and feedback.
- **Announcements:** Create and manage course announcements.

### 3. Teaching Assistant (TA) Workspace

- **Dashboard:** View assigned courses and related activities.
- **Course Management:** Access assigned course information.
- **Student Management:** View students enrolled in assigned courses.
- **Submission Review:** Review student assignment submissions.
- **Feedback:** Provide feedback on student work.
- **Grade Suggestions:** Propose grades when authorized.
- **Student Questions:** Respond to student questions.
- **Issue Reporting:** Report student-related issues.

### 4. Student Workspace

- **Browse Courses:** Explore published courses with search and category filtering.
- **Course Details:** View course information and available content.
- **Course Enrollment:** Enroll in available courses.
- **My Courses:** Access enrolled courses.
- **Learning Content:** View course modules and lessons.
- **Lesson Progress:** Mark lessons as completed and track learning progress.
- **Assignment Submission:** Submit text answers or URLs.
- **Assignment Feedback:** View submission status, grades, and instructor feedback.
- **Online Exams:** Take available exams and submit answers.
- **Grades:** View published assignment and exam grades.
- **Learning Progress:** Track course completion and learning activities.
- **Notifications:** View relevant learning notifications.
- **Certificates:** View certificates when completion requirements are met.

## Project Structure

```text
LMS/
│
├── index.html
│
├── Admin/
│   ├── admin-dashboard.html
│   ├── admin-user-management.html
│   ├── admin-course-management.html
│   ├── admin-enrollments.html
│   ├── admin-announcements.html
│   ├── admin-reports.html
│   ├── admin-system-activity.html
│   ├── admin-backup-restore.html
│   ├── admin-settings.html
│   └── ...
│
├── Instructor/
│   ├── instructor-dashboard.html
│   └── ...
│
├── TA/
│   ├── Dashboard/
│   ├── ...
│
├── Student/
│   ├── student-dashboard.html
│   ├── student-explore-courses.html
│   └── ...
│
├── js/
│   ├── app.js
│   ├── classes.js
│   ├── scripts.js
│   └── Student/
│       └── ...
│
├── data/
│   ├── users.json
│   ├── courses.json
│   ├── coursesCategories.json
│   ├── modules.json
│   ├── lessons.json
│   ├── enrollments.json
│   ├── assignments.json
│   ├── submissions.json
│   ├── exams.json
│   ├── questions.json
│   ├── examAttempts.json
│   ├── lessonProgress.json
│   ├── notifications.json
│   └── certificates.json
│
├── style/
│   └── styles.css
│
├── assets/
│   ├── Logo.png
│   ├── hero-art.svg
│   ├── admin-dashboard-chart.svg
│   └── admin-reports-chart.svg
│
└── REQS/
    └── ...
```

### Main Directories

| Directory | Description |
|---|---|
| `Admin/` | Administrator workspace pages. |
| `Instructor/` | Instructor workspace pages. |
| `TA/` | Teaching Assistant pages, including nested sections. |
| `Student/` | Student workspace pages. |
| `js/` | Shared JavaScript files and role-specific scripts. |
| `data/` | JSON files containing initial application data. |
| `style/` | Shared styles and responsive layouts. |
| `assets/` | Images, logos, icons, and dashboard artwork. |
| `REQS/` | Project requirements and workflow diagrams. |

## Technologies Used

- **HTML5** – Page structure and forms.
- **CSS3** – Styling, layouts, and responsive design.
- **Vanilla JavaScript (ES6+)** – Application logic and DOM interactions.
- **JavaScript Classes (OOP)** – Data models and object-oriented structure.
- **JSON** – Initial application and sample data.
- **LocalStorage** – Client-side data persistence.
- **SessionStorage** – Session-related browser storage.
- **Font Awesome** – Interface icons.

## Data Management

The project uses JSON files as initial seed data. The shared loader in `js/app.js` fetches these files and initializes collections in `localStorage`.

The main data collections include:

- Users
- Courses and course categories
- Modules and lessons
- Enrollments
- Assignments and submissions
- Exams, questions, and exam attempts
- Lesson progress
- Notifications
- Certificates

JavaScript classes in `js/classes.js` represent the main application data models.

Records are connected through IDs. For example, enrollments connect students with courses, lesson progress connects students with lessons, and submissions connect students with assignments.

Existing LocalStorage data takes precedence over the initial JSON seed data. To reload updated seed data, clear the site's LocalStorage and reload the application.

## Getting Started

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using a local development server, such as the VS Code Live Server extension.
4. Open `index.html` through the local server.
5. Use the demo workspace links to explore the different roles.

**Note:** Some data-loading paths are relative to the current page. For nested TA pages, initialize the application from a top-level role page first.

## Important Notes

- This is a front-end demonstration project.
- No backend or database server is connected.
- Authentication and role access are simulated on the client side and are not secure.
- Data persistence depends on browser LocalStorage and SessionStorage.
- Some interfaces may demonstrate UI interactions without implementing complete backend functionality.
- Assignment submissions support text answers and URLs; large file uploads are outside the current project scope.
- Do not use the demo data or passwords for real accounts.

## Project Goal

The goal of this project is to build a multi-role Learning Management System interface that demonstrates front-end development concepts, including DOM manipulation, JavaScript OOP, CRUD operations, browser storage, form validation, and responsive UI design.