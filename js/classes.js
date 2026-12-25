// Message For All Team   -)
// 1) update in the class you use in your task
// 2) add comment explain that you used it in your task ;to handle specific function
// 3) contact the other member of team to explain this update may affect on its code or not  !

export class User {
  //   role (student | TA | instructor | admin)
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

    if (!["Student", "TA", "Instructor", "Admin"].includes(role)) {
      console.log(`role should be in ["Student","TA","Instructor","Admin"]`);
      return;
    }
  }

  // ToDo : add your task's methods here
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
  }

<<<<<<< HEAD
  // ToDo : add your task's methods here
=======
    constructor(id, name, desc, instructor_id, categoryId, stud_mx_num, 
        stud_nums_now, updated_at, created_at,start_date,end_date,status,course_img = null, taIds = []) {
        this.id = id;
        this.name = name;
        this.desc = desc;
        this.instructor_id = instructor_id;
        this.categoryId = categoryId;
        this.taIds = taIds;   // referes to array of teaching assistant ids  (optional)
        this.stud_mx_num = stud_mx_num;
        this.stud_nums_now = stud_nums_now;
        this.updated_at = updated_at;
        this.created_at = created_at;
        this.course_img = course_img;
        this.start_date = start_date;
        this.end_date = end_date;
        this.status = status;

    }



    // ToDo : add your task's methods here  


>>>>>>> 4c0cfcdc9cc129b715c9699f7ed0228ae33337b8
}

// these classes is Amr responsibility  ( Instructor Section )

export class Lesson {
  constructor() {}
}

export class Assignment {
  constructor() {}
}

export class Exam {
  constructor() {}
}

export class Question {
  constructor() {}
}
