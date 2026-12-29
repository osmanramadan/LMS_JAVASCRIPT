const notificationsCount = document.getElementById("notifications-count");
const notificationsContainer = document.getElementById(
  "notifications-container",
);
const notificationsSearch = document.getElementById("notifications-search");
const notificationStatus = document.getElementById("notifications-status");
const markAllRead = document.getElementById("mark-all-read");
const userId = JSON.parse(sessionStorage.getItem("profile")).id;
let notifications = JSON.parse(localStorage.getItem("notifications"));
const userNotifications = notifications.filter((n) => n.student_id == userId);

markAllRead.addEventListener("click", (e) => {
  e.preventDefault();
  notifications = notifications.map((n) => {
    if (n.student_id == userId) return { ...n, is_read: true };

    return n;
  });

  localStorage.setItem("notifications", JSON.stringify(notifications));

  displayNotifications(notifications.filter((n) => n.student_id == userId));
});

const markAsRead = (id) => {
  notifications = notifications.map((n) => {
    if (n.id == id && n.student_id == userId) {
      return { ...n, is_read: true };
    }
    return n;
  });

  localStorage.setItem("notifications", JSON.stringify(notifications));

  displayNotifications(notifications.filter((n) => n.student_id == userId));
};

const displayNotifications = (notificationsList) => {
  notificationsContainer.innerHTML = "";
  notificationsCount.innerText = `${notificationsList.length} records is ths view.`;

  if (notificationsList.length === 0) {
    notificationsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <i class="fa-solid fa-book-open"></i>
        </div>
        <h3>No Notifications Found</h3>
        <p>We couldn't find any notifications matching your search. Try another keyword or status.</p>
      </div>
    `;
  } else {
    notificationsContainer.innerHTML = `
              <div class="table-wrap">
                <table class="table">
                  <thead>
                    <tr>
                      <th>
                        <button class="sort">Name ↕</button>
                      </th>
                      <th>Type</th>
                      <th>Date</th>
                      <th>status</th>
                      <th class="right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="rows">
                    ${notificationsList
                      .map((notification) => {
                        return `
                        <tr>
                      <td>
                        <span class="strong"
                          >${notification.title}</span
                        >
                      </td>
                      <td>${notification.type}</td>
                      <td>${new Date(
                        notification.created_at,
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        timeZone: "UTC",
                      })}</td>
                      <td>
                        ${
                          notification.is_read
                            ? `<span class="badge success">
                          <span class="badge-dot"></span>Read</span
                        >`
                            : `<span class="badge unread">
                          <span class="badge-dot"></span>Unread</span
                        >`
                        }
                      </td>
                      <td class="right">
                        <button
                            type="button"
                            class="button ghost mark-as-read"
                            ${notification.is_read ? "disabled" : ""}
                            data-id="${notification.id}"
                            >
                            Mark as Read
                            </button>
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

const filterNotifications = () => {
  const searchValue = notificationsSearch.value.toLowerCase();
  const statusValue = notificationStatus.value;

  const filteredNotifications = notifications
    .filter((n) => n.student_id == userId)
    .filter((notification) => {
      const matchedSearch = notification.title
        .toLowerCase()
        .includes(searchValue);

      const isRead = notification.is_read ? "read" : "unread";

      const matchedStatus = statusValue === "all" || statusValue === isRead;

      return matchedSearch && matchedStatus;
    });

  displayNotifications(filteredNotifications);
};

notificationsSearch.addEventListener("input", filterNotifications);
notificationStatus.addEventListener( "change", filterNotifications );
notificationsContainer.addEventListener("click", (e) => {
  const button = e.target.closest(".mark-as-read");
  if (!button) return;
  const notificationId = button.dataset.id;

  markAsRead(notificationId);
});
window.addEventListener("load", () => displayNotifications(userNotifications));
