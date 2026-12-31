export function getCurrentInstructor(allUsers) {
  let instructorId = 2;

  const savedProfile = sessionStorage.getItem("profile");
  if (savedProfile) {
    try {
      const profile = JSON.parse(savedProfile);
      if (profile && profile.id !== undefined && profile.id !== null) {
        instructorId = Number(profile.id);
      }
    } catch {
      return null;
    }
  }

  return (
    allUsers.find(
      (user) =>
        Number(user.id) === instructorId &&
        user.role === "Instructor" &&
        user.is_active === true,
    ) || null
  );
}

export function getAuthorizedCourse(courseId, instructor, allCourses) {
  if (!instructor || !courseId) return null;

  return (
    allCourses.find(
      (course) =>
        Number(course.id) === Number(courseId) &&
        Number(course.instructor_id) === Number(instructor.id),
    ) || null
  );
}

export async function getOrSeed(key) {
  const saved = localStorage.getItem(key);
  if (saved !== null) return JSON.parse(saved) || [];

  const res = await fetch(`../data/${key}.json`);
  const data = await res.json();
  if (localStorage.getItem(key) === null) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  return Array.isArray(data) ? data : [];
}
