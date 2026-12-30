const examAttempts = JSON.parse(localStorage.getItem("examAttempts"));
const assignments = JSON.parse(localStorage.getItem("assignments"));
const exams = JSON.parse(localStorage.getItem("exams"));
const userId = JSON.parse(sessionStorage.getItem("profile")).id;
const examsGrades = examAttempts.filter((exam) => {
  return (
    exam.student_id === userId &&
    exam.grade !== null &&
    exam.is_published === true &&
    exam.status === "submitted"
  );
});
const submissions = JSON.parse(localStorage.getItem("submissions"));
const assignmentGrades = submissions.filter((submission) => {
  return (
    submission.student_id === userId &&
    submission.grade !== null &&
    submission.is_published === true
  );
});

const grades = [
  ...assignmentGrades.map((submission) => {
    const assignment = assignments.find(
      (a) => a.id === submission.assignment_id,
    );

    return {
      title: assignment.title,
      grade: submission.grade,
      date: submission.evaluated_at,
      type: "Assignment",
    };
  }),

  ...examsGrades.map((attempt) => {
    const exam = exams.find((e) => e.id === attempt.exam_id);

    return {
      title: exam.title,
      grade: attempt.grade,
      date: attempt.submitted_at,
      type: "Exam",
    };
  }),
];
const gradesContainer = document.getElementById("grades-container");
const gradesCount = document.getElementById("grades-count");

gradesCount.innerText = `${grades.length} record in this view.`;

const displayGrades = () => {
  gradesContainer.innerHTML = "";

  if (grades.length === 0) {
    gradesContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <i class="fa-solid fa-book-open"></i>
        </div>
        <h3>No Grades Found</h3>
      </div>
    `;
  } else {
    gradesContainer.innerHTML = `
        <div class="table-wrap">
                <table class="table">
                  <thead>
                    <tr>
                      <th>
                        <button class="sort">Title ↕</button>
                      </th>
                      <th>Date</th>
                      <th>grade</th>
                      <th>type</th>
                    </tr>
                  </thead>
                  <tbody class="rows">
                    ${grades
                      .map((grade) => {
                        return `
                        <tr>
                            <td>${grade.title}</td>
                            <td>${new Date(grade.date).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                timeZone: "UTC",
                              },
                            )}</td>
                            <td>${grade.grade}</td>
                            <td>${grade.type}</td>
                        </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
        `;
  }
};

window.addEventListener("load", displayGrades);
