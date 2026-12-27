# LMS JavaScript Front-End

A Learning Management System interface built with HTML, CSS, and vanilla JavaScript. It includes demo workspaces for administrators, instructors, teaching assistants, and students. No build step or package installation is required.

## Project structure

```text
.
├── index.html             Sign-in screen and demo workspace links
├── Admin/                 Administrator pages
├── Instructor/            Instructor pages
├── TA/                    Teaching assistant pages and page scripts
├── Student/               Student pages
├── style/styles.css       Shared styles and responsive layouts
├── js/
│   ├── app.js             Shared dialogs, interactions, and seed loading
│   ├── classes.js         LMS data models
│   ├── scripts.js         Legacy placeholder script
│   └── Student/           Student page scripts
├── data/                  JSON seed records
├── assets/                Logo, dashboard artwork, and chart images
└── REQS/                  Requirements and workflow diagrams
```

## Workspaces

- **Administrator** manages users, courses, categories, enrollments, and announcements. The workspace also includes reports, activity, backup and restore, and settings pages.
- **Instructor** views assigned courses and manages course content, assignments, exams, questions, announcements, and grading.
- **Teaching Assistant** views assigned courses and students, reviews submissions, and provides feedback.
- **Student** explores courses, views lessons and progress, submits assignments, takes exams, and views grades and certificates.

List pages link to detail pages named `{role}-{entity}-view.html`. Where editing is available, forms use `{role}-{entity}-edit.html`. Some TA pages live in nested folders with their own scripts.

## Data and browser storage

The `data/` directory contains sample users, course categories, courses, modules, lessons, enrollments, assignments, submissions, exams, questions, exam attempts, lesson progress, notifications, and certificates. Records use IDs to link related data. For example, a lesson references its course and module, and an exam attempt references its student and exam.

`js/app.js` fetches the seed files and initializes missing collections in `localStorage`. Existing stored collections take precedence over the seed data. To reload updated seeds, clear this site's local storage in the browser developer tools, then reopen the Administrator dashboard.

The shared loader uses paths relative to the current page. On nested TA pages, these paths can fail to resolve. Initialize storage from a top-level role page first. Some TA page scripts also load their own collections using paths relative to their page.

The data and sign-in screen are for demonstration. There is no application backend, real authentication, or server-side permission enforcement. Some forms only validate input or display a confirmation, and changes are not consistently persisted. Do not use the sample passwords as real credentials.

## Interface and assets

`style/styles.css` contains the shared colors, typography, navigation, cards, tables, buttons, dialogs, and responsive breakpoints. HTML and page scripts use the same class names, including `button primary`, `icon-button`, `tone-blue`, and `margin-top`.

Dialogs use the native `<dialog>` element. Question forms support multiple choice, true/false, and short answer, with a correct answer and marks. The interface also includes enrollment, submission, exam, and feedback dialogs.

Dashboard artwork and charts are loaded through `<img>` elements from `assets/hero-art.svg`, `assets/admin-dashboard-chart.svg`, and `assets/admin-reports-chart.svg`. The same hero artwork is shared across role dashboards.
