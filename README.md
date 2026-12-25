# LMS JavaScript Front-End

A static Learning Management System (LMS) interface built with plain HTML, CSS, and vanilla JavaScript. There is no framework, package manager, build step, or backend required.

## Run the project

Open `index.html` in a modern browser, then choose one of the demo workspaces. You can also open a role page directly from its folder. The demo links and forms are client-side only; changes are validated or shown in dialogs but are not stored after a reload.

## Project structure

```text
.
├── index.html                 Sign-in and demo workspace links
├── style/
│   └── styles.css             Shared layout, components, and responsive styles
├── js/
│   ├── app.js                 Dialogs and front-end interactions
│   ├── classes.js             JavaScript model classes
│   └── scripts.js             Existing script entry point
├── assets/                    Logo and other static assets
├── data/                      Project data files
├── Admin/                     Administrator pages
├── Instructor/                Instructor pages
├── TA/                        Teaching assistant pages
└── Student/                   Student pages
```

Pages use Font Awesome 6.5.2 and Inter from external CDNs. An internet connection is needed to load those assets; the local HTML and CSS do not need a build process.

## Workspaces

Each role folder has its own dashboard, sidebar, and page set:

- **Administrator:** dashboard, user management, course management, enrollments, announcements, reports, system activity, backup and restore, and settings. Course categories are opened from Course Management.
- **Instructor:** dashboard, assigned courses, course content, assignments, exams, students, grades, announcements, and profile.
- **Teaching Assistant:** dashboard, assigned courses, submissions and feedback, students, announcements, and profile.
- **Student:** dashboard, course discovery and enrollment, courses, assignments, exams, grades, progress, certificates, notifications, and profile.

List pages are named for their role and section, for example `admin-course-management.html` or `student-assignments.html`. Entity detail pages use `{role}-{entity}-view.html`; available edit forms use `{role}-{entity}-edit.html`.

## Shared interactions

`js/app.js` provides native `<dialog>` modals with close and cancel controls. Add and create dialogs use fields for their entity, including course, user, module, lesson, resource, assignment, exam, and announcement data. Exam question dialogs support Multiple Choice, True-False, and Short Answer questions with a correct answer and marks. Other dialogs cover enrollment confirmation, assignment submission, exam preview and attempt, and submission review or feedback.

The interface uses sample records for demonstration. Forms apply browser required-field validation, but there is no persistence, authentication, grading service, or server-side permission enforcement. The pages and role-specific controls illustrate the intended workflow; they are not a production LMS backend.

## Styling

Shared design tokens, navigation, cards, tables, controls, dialogs, and responsive breakpoints are in `style/styles.css`. New pages reuse those classes and the existing role-specific sidebar and topbar.
