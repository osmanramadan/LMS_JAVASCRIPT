const notificationsCount = document.getElementById("notifications-count");
const notificationsContainer = document.getElementById(
  "notifications-container",
);
const notificationsSearch = document.getElementById("notifications-search");
const notificationStatus = document.getElementById("notifications-status");
const markAllRead = document.getElementById("mark-all-read");
const userId = JSON.parse(sessionStorage.getItem("profile")).id;
let notifications = JSON.parse(localStorage.getItem("notifications"));
const filteredNotifications = notifications.filter(
  (n) => n.student_id == userId,
);

markAllRead.addEventListener("click", (e) => {
  e.preventDefault();
  notifications = notifications.map((n) => {
    if (n.student_id == userId) return { ...n, is_read: true };

    return n;
  });

  localStorage.setItem("notifications", JSON.stringify(notifications));
});
