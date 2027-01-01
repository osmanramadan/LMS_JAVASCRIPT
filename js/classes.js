export class User {
  constructor(
    id,
    firstname,
    lastname,
    username,
    email,
    password,
    phone,
    role,
    is_active = true,
    updated_at = null,
    created_at = null,
    profile_img = null,
  ) {
    this.id = id;
    this.firstname = firstname;
    this.lastname = lastname;
    this.username = username;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.role = role;
    this.is_active = is_active;
    this.created_at = created_at;
    this.updated_at = updated_at;
    this.profile_img = profile_img;

    if (!["student", "ta", "instructor", "admin"].includes(role)) {
      console.log(`role should be in ["Student","TA","Instructor","Admin"]`);
      return;
    }
  }
}

export class CourseCategory {
  constructor(id, name, desc, updated_at, created_at, cat_img = null) {
    this.id = id;
    this.name = name;
    this.desc = desc;
    this.updated_at = updated_at;
    this.created_at = created_at;
    this.cat_img = cat_img;
  }
}

export class Course {
  constructor(
    id,
    name,
    desc,
    instructor_id,
    categoryId,
    stud_mx_num,
    stud_nums_now,
    updated_at,
    created_at,
    start_date,
    end_date,
    status,
    course_img = null,
    taIds = [],
  ) {
    this.id = id;
    this.name = name;
    this.desc = desc;
    this.instructor_id = instructor_id;
    this.categoryId = categoryId;
    this.taIds = taIds; // referes to array of teaching assistant ids  (optional)
    this.stud_mx_num = stud_mx_num;
    this.stud_nums_now = stud_nums_now;
    this.updated_at = updated_at;
    this.created_at = created_at;
    this.course_img = course_img;
    this.start_date = start_date;
    this.end_date = end_date;
    this.status = status;
  }
}

export class Enrollment {
  constructor(id, student_id, course_id, enrolled_at, status = "pending") {
    this.id = id;
    this.student_id = student_id;
    this.course_id = course_id;
    this.enrolled_at = enrolled_at;
    this.status = status; // "pending", "active", "rejected"
  }
}

export class Module {
  constructor(id, course_id, title, description, order) {
    this.id = id;
    this.course_id = course_id;
    this.title = title;
    this.description = description;
    this.order = order;
  }
}

export class Lesson {
  constructor(
    id,
    course_id,
    module_id,
    title,
    description,
    content,
    resource_url = null,
    order = 1,
  ) {
    this.id = id;
    this.course_id = course_id;
    this.module_id = module_id;
    this.title = title;
    this.description = description;
    this.content = content;
    this.resource_url = resource_url;
    this.order = order;
  }
}

export class Assignment {
  constructor(
    id,
    course_id,
    title,
    description,
    due_date,
    max_grade,
    instructions,
    resource_url = null,
    status = "draft",
  ) {
    this.id = id;
    this.course_id = course_id;
    this.title = title;
    this.description = description;
    this.due_date = due_date;
    this.max_grade = max_grade;
    this.instructions = instructions;
    this.resource_url = resource_url;
    this.status = status;
  }
}

export class Exam {
  constructor(
    id,
    course_id,
    title,
    description,
    duration_minutes,
    available_from,
    available_until,
    total_marks,
    passing_score,
    attempts,
    question_ids = [],
    status = "draft",
  ) {
    this.id = id;
    this.course_id = course_id;
    this.title = title;
    this.description = description;
    this.duration_minutes = duration_minutes;
    this.available_from = available_from;
    this.available_until = available_until;
    this.total_marks = total_marks;
    this.passing_score = passing_score;
    this.attempts = attempts;
    this.question_ids = question_ids;
    this.status = status;
  }
}

export class ExamAttempt {
  constructor(
    id,
    student_id,
    exam_id,
    answers = [],
    started_at = null,
    submitted_at = null,
    status = "in_progress",
    grade = null,
    is_published = false,
  ) {
    this.id = id;
    this.student_id = student_id;
    this.exam_id = exam_id;
    this.answers = answers;
    this.started_at = started_at;
    this.submitted_at = submitted_at;
    this.status = status;
    this.grade = grade;
    this.is_published = is_published;
  }
}

export class Question {
  constructor(
    id,
    exam_id,
    text,
    type,
    options = [],
    correct_answer = null,
    marks = 1,
  ) {
    this.id = id;
    this.exam_id = exam_id;
    this.text = text;
    this.type = type;
    this.options = options;
    this.correct_answer = correct_answer;
    this.marks = marks;
  }
}

export class Certificate {
  constructor(
    id,
    student_id,
    course_id,
    certificate_id,
    issued_at = new Date().toISOString(),
    certificate_url = "",
  ) {
    this.id = id;
    this.student_id = student_id;
    this.course_id = course_id;
    this.certificate_id = certificate_id;
    this.issued_at = issued_at;
    this.certificate_url = certificate_url;
  }
}

export class LessonProgress {
  constructor(
    id,
    student_id,
    course_id,
    lesson_id,
    is_completed = false,
    completed_at = null,
  ) {
    this.id = id;
    this.student_id = student_id;
    this.course_id = course_id;
    this.lesson_id = lesson_id;
    this.is_completed = is_completed;
    this.completed_at = completed_at;
  }
}

export class Submission {
  constructor(
    id,
    student_id,
    assignment_id,
    answer_text = "",
    submission_url = "",
    submitted_at = null,
    status = "draft",
    grade = null,
    feedback = "",
    evaluated_at = null,
    is_published = false,
  ) {
    this.id = id;
    this.student_id = student_id;
    this.assignment_id = assignment_id;
    this.answer_text = answer_text;
    this.submission_url = submission_url;
    this.submitted_at = submitted_at;
    this.status = status;
    this.grade = grade;
    this.feedback = feedback;
    this.evaluated_at = evaluated_at;
    this.is_published = is_published;
  }
}

export class Notification {
  constructor(
    id,
    student_id,
    title,
    type,
    related_id = null,
    is_read = false,
    created_at = new Date().toISOString(),
  ) {
    this.id = id;
    this.student_id = student_id;
    this.title = title;
    this.type = type;
    this.related_id = related_id;
    this.is_read = is_read;
    this.created_at = created_at;
  }
}
