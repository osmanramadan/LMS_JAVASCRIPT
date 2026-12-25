export const seedData = {
  "users": [
    {
      "id": 1,
      "firstname": "Sara",
      "lastname": "Hassan",
      "username": "sara_admin",
      "email": "sara.hassan@example.com",
      "password": "HashedPass@123",
      "phone": "+201001112233",
      "role": "Admin",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": "https://i.pravatar.cc/150?img=1"
    },
    {
      "id": 2,
      "firstname": "Ahmed",
      "lastname": "Ali",
      "username": "ahmed_dev",
      "email": "ahmed.ali@example.com",
      "password": "HashedPass@456",
      "phone": "+201012223344",
      "role": "Instructor",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": "https://i.pravatar.cc/150?img=11"
    },
    {
      "id": 3,
      "firstname": "Mona",
      "lastname": "Khaled",
      "username": "mona_ui",
      "email": "mona.khaled@example.com",
      "password": "HashedPass@789",
      "phone": "+201023334455",
      "role": "Instructor",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": "https://i.pravatar.cc/150?img=5"
    },
    {
      "id": 4,
      "firstname": "Omar",
      "lastname": "Youssef",
      "username": "omar_ta",
      "email": "omar.youssef@example.com",
      "password": "HashedPass@101",
      "phone": "+201034445566",
      "role": "TA",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": "https://i.pravatar.cc/150?img=12"
    },
    {
      "id": 5,
      "firstname": "Nour",
      "lastname": "Ibrahim",
      "username": "nour_ta",
      "email": "nour.ibrahim@example.com",
      "password": "HashedPass@102",
      "phone": "+201045556677",
      "role": "TA",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": "https://i.pravatar.cc/150?img=9"
    },
    {
      "id": 6,
      "firstname": "Youssef",
      "lastname": "Mahmoud",
      "username": "youssef_m",
      "email": "youssef.m@example.com",
      "password": "HashedPass@201",
      "phone": "+201056667788",
      "role": "Student",
      "is_active": true,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": null
    },
    {
      "id": 7,
      "firstname": "Salma",
      "lastname": "Tarek",
      "username": "salma_t",
      "email": "salma.t@example.com",
      "password": "HashedPass@202",
      "phone": "+201067778899",
      "role": "Student",
      "is_active": false,
      "created_at": "2026-12-25T15:20:00.000Z",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "profile_img": null
    }
  ],
  "courseCategories": [
    {
      "id": 1,
      "name": "Web Development",
      "desc": "Frontend, backend, and full-stack web engineering courses.",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "cat_img": "https://placehold.co/600x400?text=Web+Dev"
    },
    {
      "id": 2,
      "name": "UI/UX Design",
      "desc": "User interface design, wireframing, prototyping, and research.",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "cat_img": "https://placehold.co/600x400?text=UI+UX"
    },
    {
      "id": 3,
      "name": "Data Science",
      "desc": "Python, SQL, data analysis, and machine learning fundamentals.",
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "cat_img": null
    }
  ],
  "courses": [
    {
      "id": 101,
      "name": "Full-Stack JavaScript Bootcamp",
      "desc": "Learn modern ES6+, Node.js, Express, and relational databases from scratch.",
      "instructor_id": 2,
      "categoryId": 1,
      "taIds": [4, 5],
      "stud_mx_num": 40,
      "stud_nums_now": 28,
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "course_img": "https://placehold.co/600x400?text=FullStack+JS",
      "start_date": "2027-01-10",
      "end_date": "2027-04-10",
      "status":"drafted"
    },
    {
      "id": 102,
      "name": "UI/UX Foundations with Figma",
      "desc": "Design responsive interfaces, build design systems, and run usability tests.",
      "instructor_id": 3,
      "categoryId": 2,
      "taIds": [5],
      "stud_mx_num": 30,
      "stud_nums_now": 22,
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "course_img": "https://placehold.co/600x400?text=Figma+UI+UX",
      "start_date": "2027-02-01",
      "end_date": "2027-03-15",
      "status":"drafted" 
    },
    {
      "id": 103,
      "name": "Intro to Python & Data Analysis",
      "desc": "Hands-on data cleaning, visualization, and analysis using Pandas.",
      "instructor_id": 2,
      "categoryId": 3,
      "taIds": [],
      "stud_mx_num": 50,
      "stud_nums_now": 15,
      "updated_at": "2026-12-25T15:20:00.000Z",
      "created_at": "2026-12-25T15:20:00.000Z",
      "course_img": null,
      "start_date": "2027-03-01",
      "end_date": "2027-05-01",
       "status":"published" 
    }
  ]
}