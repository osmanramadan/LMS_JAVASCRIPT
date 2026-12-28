const profile = sessionStorage.getItem("profile");
const userId = JSON.parse(profile).id;
const certificatesContainer = document.getElementById("certificates-container");

const courses = JSON.parse(localStorage.getItem("courses"));
const certificates = localStorage.getItem("certificates");
let filteredCertificates = JSON.parse(certificates).filter(
  (c) => c.student_id == userId,
);

const displayCertificates = () => {
  certificatesContainer.innerHTML = "";

  if (filteredCertificates.length === 0) {
    certificatesContainer.innerHTML = `
        <div class="empty">
                <span class="empty-icon">
                <i class="fa-solid fa-file-lines"></i
                ></span>
                <p class="strong">No certificates available</p>
                <p class="muted">
                Complete every lesson in a course to earn a certificate.
                </p>
        </div>`;
  } else {
    certificatesContainer.innerHTML = `
        <div class="table-wrap">
        <table class="table">
            <thead>
            <tr>
                <th scope="col">Course</th>
                <th scope="col">Certificate ID</th>
                <th scope="col">Issued date</th>
                <th scope="col" class="right">Actions</th>
            </tr>
            </thead>
             <tbody class="rows">
            ${filteredCertificates
              .map((certificate) => {
                const course = courses.find(
                  (c) => c.id === certificate.course_id,
                );

                return `
                <tr>
                  <td>${course ? course.name : "_"}</td>
                  <td>${certificate.certificate_id}</td>
                  <td>${new Date(certificate.issued_at).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    },
                  )}</td>
                  <td class="right">
                    <a href="${certificate.certificate_url}" 
                    target="_blank" 
                    class="button ghost">
                      View Certificate
                    </a>
                  </td>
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

window.addEventListener("load", displayCertificates);
