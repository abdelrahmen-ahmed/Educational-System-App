# Educational Platform Architecture (Portfolio Project)

## Overview

منصة تعليمية تجريبية لإظهار مهارات Full‑Stack باستخدام:

- Backend: NestJS
- Frontend: SvelteKit
- Database: PostgreSQL
- Styling: Tailwind CSS

---

# 1. Backend Modules

```
src
 ├ modules
 │   ├ auth
 │   ├ users
 │   ├ courses
 │   ├ sections
 │   ├ lessons
 │   ├ enrollments
 │   ├ progress
 │   ├ comments
 │   ├ categories
 │   └ uploads
 │
 ├ common
 │   ├ guards
 │   ├ decorators
 │   ├ interceptors
 │   └ filters
 │
 ├ database
 └ config
```

---

# 2. Backend Modules Responsibilities

## Auth Module

Features

- Register
- Login
- JWT Authentication
- Password hashing

Endpoints

```
POST /auth/register
POST /auth/login
GET  /auth/me
```

---

## Users Module

Features

- User profile
- Instructor profile
- Role management

Endpoints

```
GET   /users/me
PATCH /users/me
GET   /users/:id
```

---

## Courses Module

Features

- Create course
- Update course
- Publish course
- Course listing

Endpoints

```
GET    /courses
GET    /courses/:slug
POST   /courses
PATCH  /courses/:id
DELETE /courses/:id
```

---

## Sections Module

Features

- Course structure

Endpoints

```
POST   /sections
PATCH  /sections/:id
DELETE /sections/:id
```

---

## Lessons Module

Features

- Lesson content
- Video
- Ordering

Endpoints

```
GET    /lessons/:id
POST   /lessons
PATCH  /lessons/:id
DELETE /lessons/:id
```

---

## Enrollment Module

Features

- User enrollment
- Student courses

Endpoints

```
POST /enrollments
GET  /users/me/courses
```

---

## Progress Module

Features

- Track lesson completion
- Course progress

Endpoints

```
POST /progress/complete
GET  /courses/:id/progress
```

---

## Comments Module

Features

- Lesson comments
- Replies

Endpoints

```
GET  /lessons/:id/comments
POST /comments
DELETE /comments/:id
```

---

## Upload Module

Features

- Upload images
- Upload videos

Endpoints

```
POST /uploads/image
POST /uploads/video
```

---

# 3. Database Schema

## Tables

```
users
courses
sections
lessons
enrollments
lesson_progress
comments
categories
course_categories
```

---

## users

```
id
name
email
password_hash
role
avatar_url
created_at
updated_at
```

roles

```
student
instructor
admin
```

---

## courses

```
id
title
slug
description
thumbnail_url
instructor_id
price
is_published
created_at
updated_at
```

---

## sections

```
id
course_id
title
order_index
created_at
```

---

## lessons

```
id
section_id
title
video_url
content
duration
order_index
created_at
```

---

## enrollments

```
id
user_id
course_id
enrolled_at
```

---

## lesson_progress

```
id
user_id
lesson_id
completed
completed_at
```

---

## comments

```
id
user_id
lesson_id
parent_id
content
created_at
```

---

## categories

```
id
name
slug
```

---

## course_categories

```
course_id
category_id
```

---

# 4. Database Relationships

```
User
 ├── Courses (Instructor)
 ├── Enrollments
 └── LessonProgress

Course
 ├── Sections
 ├── Enrollments
 └── Categories

Section
 └── Lessons

Lesson
 ├── Comments
 └── LessonProgress
```

---

# 5. Frontend Pages (SvelteKit)

```
/
/login
/register

/courses
/courses/[slug]

/lesson/[id]

/dashboard

/dashboard/courses
/dashboard/courses/new
/dashboard/courses/[id]/edit

/dashboard/courses/[id]/sections
/dashboard/lessons/[id]

/profile
```

---

# 6. UI Components

```
components

CourseCard
CourseGrid
CourseHeader

LessonSidebar
LessonPlayer
LessonNavigation

CommentSection
CommentItem
CommentForm

ProgressBar

DashboardSidebar
CourseEditor
SectionEditor
LessonEditor
```

---

# 7. Core Features

## Authentication

```
register
login
logout
jwt auth
role based access
```

---

## Course Management

Instructor can

```
create course
edit course
publish course
upload thumbnail
add sections
add lessons
```

---

## Course Enrollment

Student can

```
browse courses
view course page
enroll in course
track progress
```

---

## Video Learning

Lesson page contains

```
video player
lesson description
navigation
comments
progress tracking
```

---

## Progress Tracking

```
lesson completion
course progress percentage
resume learning
```

---

## Comments

```
lesson comments
replies
delete own comment
```

---

# 8. Dashboard Features

## Instructor Dashboard

```
course analytics
student count
lesson count
edit course
```

## Student Dashboard

```
enrolled courses
course progress
recent lessons
```

---

# 9. Optional Advanced Features

```
search courses
filter by category
notifications
analytics
```

---

# 10. Frontend Structure

```
src
 ├ routes
 ├ components
 ├ lib
 ├ stores
 └ services
```

---

# 11. Backend Structure

```
src
 ├ modules
 ├ common
 ├ database
 ├ config
 └ utils
```
