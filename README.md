# 🏫 School Management System (SMS) - Collaborative Full-Stack Project

[![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot%203.x-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/Frontend-React%2018.x-blue.svg)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2015+-blueviolet.svg)](https://www.postgresql.org/)
[![Git Branching](https://img.shields.io/badge/GitFlow-Feature%20Branching-orange.svg)](https://git-scm.com/)

A comprehensive, enterprise-grade, role-based School Management System developed collaboratively by a team of **9 engineering students**. This system manages all core academic and administrative operations, including student admissions, faculty records, classrooms, daily attendance, fee collections, grading, timetables, and school-wide communications.

---

## 📑 Table of Contents
1. [Project Overview & Tech Stack](#-project-overview--tech-stack)
2. [Team Roster & 9-Member Division Matrix](#-team-roster--9-member-division-matrix)
3. [System Architecture & Folder Structure](#-system-architecture--folder-structure)
4. [Detailed Module Specifications (1 to 9)](#-detailed-module-specifications)
   - [Module 1: Authentication, RBAC & Executive Dashboard](#module-1-authentication-rbac--executive-dashboard)
   - [Module 2: Student Admission & Profile Management](#module-2-student-admission--profile-management)
   - [Module 3: Teacher & Faculty Management](#module-3-teacher--faculty-management)
   - [Module 4: Class, Section & Subject Management](#module-4-class-section--subject-management)
   - [Module 5: Attendance Tracking & Reporting](#module-5-attendance-tracking--reporting)
   - [Module 6: Fee Structure, Invoicing & Payments](#module-6-fee-structure-invoicing--payments)
   - [Module 7: Examination, Grading & Report Cards](#module-7-examination-grading--report-cards)
   - [Module 8: Timetable & Scheduling Management](#module-8-timetable--scheduling-management)
   - [Module 9: Notice Board, Communications & Parent Portal](#module-9-notice-board-communications--parent-portal)
5. [Database Schema & ER Relationships](#-database-schema--er-relationships)
6. [Local Environment Setup & Installation Guide](#-local-environment-setup--installation-guide)
7. [Strict Git Branching & Collaboration Workflow](#-strict-git-branching--collaboration-workflow)
8. [Tomorrow's Viva & Presentation Defense Guide](#-tomorrows-viva--presentation-defense-guide)

---

## 💻 Project Overview & Tech Stack

### Technology Architecture
- **Backend Framework:** Java 17 / 21, Spring Boot 3.x
  - **Data Access:** Spring Data JPA / Hibernate
  - **Security:** Spring Security 6 with JWT (JSON Web Tokens)
  - **Build Tool:** Apache Maven
- **Frontend Framework:** React.js (Vite / Create React App)
  - **Routing:** React Router DOM v6
  - **HTTP Client:** Axios (with request/response interceptors)
  - **Styling:** Tailwind CSS / Bootstrap 5 & Lucide React Icons
  - **Charts:** Chart.js / Recharts
- **Database:** PostgreSQL 15+
- **Version Control:** Git & GitHub / GitLab

---

## 👥 Team Roster & 9-Member Division Matrix

Each team member is responsible for a full vertical slice of the application: **Database Table(s) + Spring Boot REST APIs + React Components + Unit/Integration Verification**.

| Member # | Assigned Module | Git Feature Branch | Core Responsibilities |
|:---:|:---|:---|:---|
| **Member 1** | **Authentication, RBAC & Dashboard** | `feature/auth-and-dashboard` | JWT Login/Registration, Role Guards (`ADMIN`, `TEACHER`, `STUDENT`, `PARENT`), KPI Summary Dashboard |
| **Member 2** | **Student Admission & Profile** | `feature/student-management` | Student registration, profile viewing, search/filter, update details, student status management |
| **Member 3** | **Teacher & Faculty Management** | `feature/teacher-management` | Faculty directory, subject qualifications, department assignments, teacher profile records |
| **Member 4** | **Class, Section & Subjects** | `feature/class-management` | Academic classes, section allocation, classroom capacities, subject-to-class mapping |
| **Member 5** | **Attendance Tracking & Reports** | `feature/attendance-management` | Bulk student attendance marking, monthly attendance records, percentage calculations, defaulter lists |
| **Member 6** | **Fee Structure & Invoicing** | `feature/fee-management` | Fee categories, student fee generation, installment tracking, balance calculation, receipt printing |
| **Member 7** | **Exams, Marks & Report Cards** | `feature/exam-management` | Exam scheduling, subject marks entry, GPA/grade calculation engine, student report card generator |
| **Member 8** | **Timetable & Scheduling** | `feature/timetable-management` | Weekly class schedules, period allocation, conflict detection (teacher/room double-booking) |
| **Member 9** | **Notice Board & Parent Portal** | `feature/notice-and-parent-portal` | School announcements, broadcast priority flags, parent-child linking, parent summary overview |

---

## 🏗️ System Architecture & Folder Structure

To ensure 9 developers work concurrently without git merge conflicts, the codebase uses a **modular package-by-feature pattern**. Developers work only inside their designated folders.

```text
school-management-system/
│
├── backend/
│   ├── src/main/java/com/school/
│   │   ├── SchoolManagementApplication.java
│   │   ├── config/
│   │   │   ├── CorsConfig.java               # Global CORS configuration
│   │   │   └── SwaggerConfig.java            # OpenAPI / Swagger UI docs
│   │   ├── common/
│   │   │   ├── BaseEntity.java               # id, createdAt, updatedAt
│   │   │   └── ApiResponse.java              # Standard JSON response wrapper
│   │   ├── auth/                             # [Member 1]
│   │   │   ├── controller/AuthController.java
│   │   │   ├── entity/User.java
│   │   │   ├── repository/UserRepository.java
│   │   │   ├── service/AuthService.java
│   │   │   └── security/ (JwtFilter, JwtUtils, SecurityConfig)
│   │   ├── student/                          # [Member 2]
│   │   │   ├── controller/StudentController.java
│   │   │   ├── entity/Student.java
│   │   │   ├── repository/StudentRepository.java
│   │   │   └── service/StudentService.java
│   │   ├── teacher/                          # [Member 3]
│   │   │   ├── controller/TeacherController.java
│   │   │   ├── entity/Teacher.java
│   │   │   ├── repository/TeacherRepository.java
│   │   │   └── service/TeacherService.java
│   │   ├── classroom/                        # [Member 4]
│   │   │   ├── controller/ClassController.java
│   │   │   ├── entity/ClassRoom.java, Subject.java
│   │   │   ├── repository/ClassRepository.java, SubjectRepository.java
│   │   │   └── service/ClassService.java
│   │   ├── attendance/                       # [Member 5]
│   │   │   ├── controller/AttendanceController.java
│   │   │   ├── entity/Attendance.java
│   │   │   ├── repository/AttendanceRepository.java
│   │   │   └── service/AttendanceService.java
│   │   ├── fee/                              # [Member 6]
│   │   │   ├── controller/FeeController.java
│   │   │   ├── entity/FeeInvoice.java, FeePayment.java
│   │   │   ├── repository/FeeInvoiceRepository.java
│   │   │   └── service/FeeService.java
│   │   ├── exam/                             # [Member 7]
│   │   │   ├── controller/ExamController.java
│   │   │   ├── entity/Exam.java, ExamMarks.java
│   │   │   ├── repository/ExamRepository.java, ExamMarksRepository.java
│   │   │   └── service/ExamService.java
│   │   ├── timetable/                        # [Member 8]
│   │   │   ├── controller/TimetableController.java
│   │   │   ├── entity/TimetableSlot.java
│   │   │   ├── repository/TimetableRepository.java
│   │   │   └── service/TimetableService.java
│   │   └── notice/                           # [Member 9]
│   │       ├── controller/NoticeController.java, ParentController.java
│   │       ├── entity/Notice.java, Parent.java
│   │       ├── repository/NoticeRepository.java, ParentRepository.java
│   │       └── service/NoticeService.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── schema.sql                        # Initial table schemas
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axiosClient.js                # Axios instance with Bearer Token injector
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── ProtectedRoute.jsx            # [Member 1]
    │   │   └── StatCard.jsx
    │   ├── pages/
    │   │   ├── auth/                         # [Member 1]
    │   │   │   ├── Login.jsx
    │   │   │   └── DashboardHome.jsx
    │   │   ├── students/                     # [Member 2]
    │   │   │   ├── StudentList.jsx
    │   │   │   ├── StudentAdmissionForm.jsx
    │   │   │   └── StudentProfileModal.jsx
    │   │   ├── teachers/                     # [Member 3]
    │   │   │   ├── TeacherDirectory.jsx
    │   │   │   ├── AddTeacherModal.jsx
    │   │   │   └── TeacherProfile.jsx
    │   │   ├── classes/                      # [Member 4]
    │   │   │   ├── ClassManager.jsx
    │   │   │   └── SubjectAllocation.jsx
    │   │   ├── attendance/                   # [Member 5]
    │   │   │   ├── MarkAttendance.jsx
    │   │   │   └── AttendanceReport.jsx
    │   │   ├── fees/                         # [Member 6]
    │   │   │   ├── FeeInvoiceList.jsx
    │   │   │   ├── CollectFeeModal.jsx
    │   │   │   └── PrintReceipt.jsx
    │   │   ├── exams/                        # [Member 7]
    │   │   │   ├── ExamSchedule.jsx
    │   │   │   ├── MarksEntrySheet.jsx
    │   │   │   └── StudentReportCard.jsx
    │   │   ├── timetable/                    # [Member 8]
    │   │   │   ├── WeeklyTimetableGrid.jsx
    │   │   │   └── AddSlotModal.jsx
    │   │   └── notices/                      # [Member 9]
    │   │       ├── NoticeBoard.jsx
    │   │       ├── AddNoticeModal.jsx
    │   │       └── ParentPortal.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

---

## 📦 Detailed Module Specifications

---

### Module 1: Authentication, RBAC & Executive Dashboard
* **Owner:** Member 1
* **Git Branch:** `feature/auth-and-dashboard`
* **Purpose:** Provides security infrastructure, login mechanisms, JSON Web Tokens (JWT), role-based endpoint authorization, and high-level metric KPIs for school administrators.

#### 1. Database Schema (`users`)
```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('ROLE_ADMIN', 'ROLE_TEACHER', 'ROLE_STUDENT', 'ROLE_PARENT')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Access Role | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Authenticates credentials and returns JWT token + user details |
| `POST` | `/api/auth/register` | `ADMIN` | Registers a new system user |
| `GET` | `/api/dashboard/stats` | `ADMIN`, `TEACHER` | Aggregates count of students, teachers, classes, and revenue collected |

#### 3. Frontend UI Components
- **`Login.jsx`:** Clean card form with email/username and password. Validates inputs, makes login request, stores JWT in `localStorage`, and updates Auth Context.
- **`DashboardHome.jsx`:** Features 4 statistical overview cards (Total Students, Active Teachers, Classes, Today's Attendance %) plus a monthly fee collection chart.
- **`ProtectedRoute.jsx`:** Checks JWT presence and decoded roles before rendering child routes.

---

### Module 2: Student Admission & Profile Management
* **Owner:** Member 2
* **Git Branch:** `feature/student-management`
* **Purpose:** Handles the end-to-end admission process, maintaining personal, contact, and academic status records for every enrolled student.

#### 1. Database Schema (`students`)
```sql
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    admission_no VARCHAR(30) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(10) NOT NULL,
    blood_group VARCHAR(5),
    emergency_contact VARCHAR(20) NOT NULL,
    address TEXT,
    class_id BIGINT REFERENCES classes(id),
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'TRANSFERRED', 'GRADUATED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/students` | Enrolls a new student with unique admission number |
| `GET` | `/api/students` | Lists all students with pagination and query filters (`?classId=&search=`) |
| `GET` | `/api/students/{id}` | Fetches detailed personal and academic student profile |
| `PUT` | `/api/students/{id}` | Updates student demographic, address, or academic details |
| `DELETE` | `/api/students/{id}` | Marks student status as `INACTIVE` or `TRANSFERRED` |

#### 3. Frontend UI Components
- **`StudentList.jsx`:** Data table with live search by name/admission number, class filters, pagination, and action icons (Edit, View, Delete).
- **`StudentAdmissionForm.jsx`:** Form featuring input validation (DOB, blood group, emergency contact) to register new admissions.
- **`StudentProfileModal.jsx`:** Detailed modal card displaying student demographic details and assigned class.

---

### Module 3: Teacher & Faculty Management
* **Owner:** Member 3
* **Git Branch:** `feature/teacher-management`
* **Purpose:** Maintains staff directories, qualifications, department allocations, and contact information for teaching and administrative personnel.

#### 1. Database Schema (`teachers`)
```sql
CREATE TABLE teachers (
    id BIGSERIAL PRIMARY KEY,
    employee_code VARCHAR(30) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    qualification VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    joining_date DATE NOT NULL,
    specialization VARCHAR(100),
    salary NUMERIC(10, 2),
    is_active BOOLEAN DEFAULT TRUE
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/teachers` | Adds a new faculty member with employee code |
| `GET` | `/api/teachers` | Retrieves all active teachers (filterable by department) |
| `GET` | `/api/teachers/{id}` | Fetches individual teacher profile and assigned subjects |
| `PUT` | `/api/teachers/{id}` | Updates teacher qualification, phone, or salary |
| `DELETE` | `/api/teachers/{id}` | Soft-deletes teacher record (`is_active = false`) |

#### 3. Frontend UI Components
- **`TeacherDirectory.jsx`:** Grid of faculty cards displaying avatar, employee ID, department badge, and email/phone.
- **`AddTeacherModal.jsx`:** Form modal with email validation, joining date picker, and department dropdown.
- **`TeacherProfile.jsx`:** Profile page presenting staff credentials and subjects handled.

---

### Module 4: Class, Section & Subject Management
* **Owner:** Member 4
* **Git Branch:** `feature/class-management`
* **Purpose:** Defines the academic hierarchy by managing classes, dividing sections, tracking classroom capacities, and allocating subject curricula.

#### 1. Database Schema (`classes` & `subjects`)
```sql
CREATE TABLE classes (
    id BIGSERIAL PRIMARY KEY,
    class_name VARCHAR(50) NOT NULL,      -- e.g. "Grade 10"
    section VARCHAR(10) NOT NULL,          -- e.g. "A"
    room_number VARCHAR(20),
    class_teacher_id BIGINT REFERENCES teachers(id),
    capacity INT DEFAULT 40,
    UNIQUE (class_name, section)
);

CREATE TABLE subjects (
    id BIGSERIAL PRIMARY KEY,
    subject_code VARCHAR(20) UNIQUE NOT NULL, -- e.g. "MATH-10"
    subject_name VARCHAR(100) NOT NULL,        -- e.g. "Mathematics"
    class_id BIGINT REFERENCES classes(id),
    teacher_id BIGINT REFERENCES teachers(id)
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/classes` | Creates a new class section with assigned class teacher |
| `GET` | `/api/classes` | Returns all class sections with student counts |
| `POST` | `/api/subjects` | Registers a curriculum subject linked to a class & teacher |
| `GET` | `/api/classes/{id}/students` | Lists all students enrolled in a specific class section |

#### 3. Frontend UI Components
- **`ClassManager.jsx`:** Visual grid of class cards showing section, class teacher name, room number, and capacity status bar.
- **`SubjectAllocation.jsx`:** Interface to link subjects to specific teachers and classes.
- **`ClassRosterModal.jsx`:** Pop-up displaying the names and roll numbers of all students inside that class.

---

### Module 5: Attendance Tracking & Reporting
* **Owner:** Member 5
* **Git Branch:** `feature/attendance-management`
* **Purpose:** Enables teachers to record daily student attendance in bulk and generates monthly analytics and percentage warnings.

#### 1. Database Schema (`attendance`)
```sql
CREATE TABLE attendance (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id),
    class_id BIGINT NOT NULL REFERENCES classes(id),
    attendance_date DATE NOT NULL,
    status VARCHAR(15) NOT NULL CHECK (status IN ('PRESENT', 'ABSENT', 'LATE', 'EXCUSED')),
    remarks VARCHAR(255),
    UNIQUE (student_id, attendance_date)
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/attendance/bulk` | Submits attendance array for an entire class on a given date |
| `GET` | `/api/attendance/class/{classId}` | Retrieves daily register (`?date=YYYY-MM-DD`) |
| `GET` | `/api/attendance/student/{studentId}/summary` | Computes total days, days present, and overall percentage (%) |
| `GET` | `/api/attendance/defaulters` | Lists students below minimum attendance threshold (e.g. < 75%) |

#### 3. Frontend UI Components
- **`MarkAttendance.jsx`:** Date and Class selector that loads the student roster with one-click status pills (`Present`, `Absent`, `Late`, `Excused`) and a "Submit Register" button.
- **`AttendanceReport.jsx`:** Monthly attendance report with progress bars and color tags (Green ≥ 75%, Red < 75%).

---

### Module 6: Fee Structure, Invoicing & Payments
* **Owner:** Member 6
* **Git Branch:** `feature/fee-management`
* **Purpose:** Handles financial operations, including issuing term fee invoices, tracking paid installments, identifying fee defaulters, and printing receipts.

#### 1. Database Schema (`fee_invoices` & `fee_payments`)
```sql
CREATE TABLE fee_invoices (
    id BIGSERIAL PRIMARY KEY,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    student_id BIGINT NOT NULL REFERENCES students(id),
    fee_type VARCHAR(50) NOT NULL, -- "TUITION", "LAB", "TRANSPORT", "LIBRARY"
    total_amount NUMERIC(10, 2) NOT NULL,
    paid_amount NUMERIC(10, 2) DEFAULT 0.00,
    due_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PAID', 'PARTIAL', 'PENDING', 'OVERDUE')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE fee_payments (
    id BIGSERIAL PRIMARY KEY,
    invoice_id BIGINT NOT NULL REFERENCES fee_invoices(id),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount_paid NUMERIC(10, 2) NOT NULL,
    payment_mode VARCHAR(20) NOT NULL CHECK (payment_mode IN ('CASH', 'ONLINE', 'CHEQUE', 'UPI')),
    transaction_ref VARCHAR(100)
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/fees/invoices` | Generates a fee invoice for a student or entire class |
| `POST` | `/api/fees/invoices/{id}/pay` | Records a payment installment and updates invoice status |
| `GET` | `/api/fees/student/{studentId}` | Returns complete billing and payment history for a student |
| `GET` | `/api/fees/defaulters` | Retrieves list of students with overdue fee payments |

#### 3. Frontend UI Components
- **`FeeInvoiceList.jsx`:** Invoice table with status filters (`Paid`, `Partial`, `Pending`, `Overdue`), total amount, and due date.
- **`CollectFeeModal.jsx`:** Payment dialog allowing partial or full payment with payment mode selector (Cash, UPI, Online).
- **`PrintReceipt.jsx`:** Formatted, print-ready receipt view with school banner, student info, invoice ID, and paid amount.

---

### Module 7: Examination, Grading & Report Cards
* **Owner:** Member 7
* **Git Branch:** `feature/exam-management`
* **Purpose:** Manages exam schedules, bulk marks entry for class subjects, automated grade computation, and digital report card generation.

#### 1. Database Schema (`exams` & `exam_marks`)
```sql
CREATE TABLE exams (
    id BIGSERIAL PRIMARY KEY,
    exam_name VARCHAR(100) NOT NULL, -- e.g. "Mid-Term Examination 2026"
    academic_term VARCHAR(30) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL
);

CREATE TABLE exam_marks (
    id BIGSERIAL PRIMARY KEY,
    exam_id BIGINT NOT NULL REFERENCES exams(id),
    student_id BIGINT NOT NULL REFERENCES students(id),
    subject_id BIGINT NOT NULL REFERENCES subjects(id),
    marks_obtained NUMERIC(5, 2) NOT NULL,
    max_marks NUMERIC(5, 2) DEFAULT 100.00,
    grade VARCHAR(5),
    UNIQUE (exam_id, student_id, subject_id)
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/exams` | Creates a new examination term |
| `POST` | `/api/exams/marks/bulk` | Submits scores for all students in a subject and calculates grades |
| `GET` | `/api/exams/report-card/{studentId}/{examId}` | Calculates total score, percentage, and returns complete report card |
| `GET` | `/api/exams/{examId}/class/{classId}` | Returns class performance breakdown and ranking |

#### 3. Frontend UI Components
- **`ExamSchedule.jsx`:** Timeline listing exams, term durations, and subject exam dates.
- **`MarksEntrySheet.jsx`:** Spreadsheet-style input form for teachers to rapidly key in marks with automatic validation (`0 <= marks <= maxMarks`).
- **`StudentReportCard.jsx`:** Formal grade card component displaying marks, letter grades (A+, A, B, C, F), percentage, and teacher remarks.

---

### Module 8: Timetable & Scheduling Management
* **Owner:** Member 8
* **Git Branch:** `feature/timetable-management`
* **Purpose:** Generates weekly period timetables for classes, assigns teachers and rooms, and executes conflict detection to prevent scheduling collisions.

#### 1. Database Schema (`timetable_slots`)
```sql
CREATE TABLE timetable_slots (
    id BIGSERIAL PRIMARY KEY,
    class_id BIGINT NOT NULL REFERENCES classes(id),
    subject_id BIGINT NOT NULL REFERENCES subjects(id),
    teacher_id BIGINT NOT NULL REFERENCES teachers(id),
    day_of_week VARCHAR(15) NOT NULL CHECK (day_of_week IN ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY')),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    room_number VARCHAR(20) NOT NULL
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/timetable` | Creates a period slot (validates teacher and room availability) |
| `GET` | `/api/timetable/class/{classId}` | Fetches weekly schedule matrix for a class |
| `GET` | `/api/timetable/teacher/{teacherId}` | Fetches individual weekly schedule for a teacher |
| `DELETE` | `/api/timetable/{id}` | Removes a scheduled period slot |

#### 3. Frontend UI Components
- **`WeeklyTimetableGrid.jsx`:** Interactive 5-day grid (Monday to Friday vs Periods 1-7) displaying subject, teacher, and room tags.
- **`AddSlotModal.jsx`:** Form with conflict validation alerts (e.g. "Teacher already booked in Room 102 during Period 3").

---

### Module 9: Notice Board, Communications & Parent Portal
* **Owner:** Member 9
* **Git Branch:** `feature/notice-and-parent-portal`
* **Purpose:** Coordinates school-wide broadcasts and announcements with priority tags, and provides a parent portal for tracking child progress.

#### 1. Database Schema (`notices` & `parents`)
```sql
CREATE TABLE notices (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    target_audience VARCHAR(30) DEFAULT 'ALL' CHECK (target_audience IN ('ALL', 'TEACHERS', 'STUDENTS', 'PARENTS')),
    is_pinned BOOLEAN DEFAULT FALSE,
    posted_by VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE parents (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    relationship VARCHAR(30) NOT NULL, -- "FATHER", "MOTHER", "GUARDIAN"
    student_id BIGINT REFERENCES students(id)
);
```

#### 2. Backend Endpoints (Spring Boot)
| HTTP Method | Endpoint URI | Description |
|---|---|---|
| `POST` | `/api/notices` | Publishes an announcement (`ADMIN` / `TEACHER`) |
| `GET` | `/api/notices` | Fetches active notices ordered by pinned status and date |
| `DELETE` | `/api/notices/{id}` | Deletes an announcement |
| `GET` | `/api/parents/child-summary/{parentId}` | Returns linked child's attendance %, latest exam grades, and pending fees |

#### 3. Frontend UI Components
- **`NoticeBoard.jsx`:** Feed of announcements featuring audience badges, date stamps, and pin indicators.
- **`AddNoticeModal.jsx`:** Modal for publishing announcements with title, audience selector, and pin toggle.
- **`ParentPortal.jsx`:** Clean dashboard for parents showing their child's attendance rate, latest exam report, and fee invoice status.

---

## 🗄️ Database Schema & ER Relationships

```
 [users] 
    │
    ├── (1:1) ── [parents] ─────── (M:1) ──┐
    │                                      │
 [teachers] (1:M) ── [subjects]            │
    │                   │                  │
    │ (1:M)             │ (1:M)            ▼
    ▼                   ▼             [students] (1:M) ── [attendance]
 [classes] (1:M) ── [timetable]            │
                        ▲                  ├── (1:M) ── [fee_invoices] ── (1:M) ── [fee_payments]
                        │                  │
                     [exams] (1:M) ────────┴── (1:M) ── [exam_marks]
```

---

## 🚀 Local Environment Setup & Installation Guide

### Prerequisites
- **Java Development Kit (JDK):** Version 17 or 21
- **Node.js & npm:** Node 18.x or 20.x, npm 9+
- **PostgreSQL:** Version 15+ (Running on default port `5432`)
- **Git:** Latest version

---

### Step 1: PostgreSQL Setup
1. Open pgAdmin or terminal `psql`:
```sql
CREATE DATABASE school_db;
CREATE USER school_admin WITH ENCRYPTED PASSWORD 'admin123';
GRANT ALL PRIVILEGES ON DATABASE school_db TO school_admin;
```

---

### Step 2: Backend Setup (Spring Boot)
1. Navigate to the `backend/` directory:
```bash
cd backend
```
2. Configure `src/main/resources/application.properties`:
```properties
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/school_db
spring.datasource.username=school_admin
spring.datasource.password=admin123
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# JWT Secret Configuration
app.jwt.secret=SchoolManagementSystemSuperSecretKey2026MustBeAtLeast32BytesLong!
app.jwt.expiration-ms=86400000
```
3. Build and launch the Spring Boot server:
```bash
mvn clean install
mvn spring-boot:run
```
> Server starts on `http://localhost:8080`.

---

### Step 3: Frontend Setup (React.js)
1. Navigate to the `frontend/` directory:
```bash
cd ../frontend
```
2. Install dependencies:
```bash
npm install
```
3. Ensure `src/api/axiosClient.js` points to the backend:
```javascript
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
```
4. Start the development server:
```bash
npm run dev
```
> Web client opens on `http://localhost:5173` (or `http://localhost:3000`).

---

## 🔀 Strict Git Branching & Collaboration Workflow

To ensure smooth collaboration across all 9 members, everyone must adhere strictly to the **GitFlow** branching strategy.

```
       [main] ─────────────────────────── (Production Releases)
         ▲
         │ (Merge when project is 100% complete)
      [develop] ───────────────────────── (Integration Branch)
         ▲   ▲   ▲   ▲   ▲   ▲   ▲   ▲   ▲
         │   │   │   │   │   │   │   │   └── feature/notice-and-parent-portal
         │   │   │   │   │   │   │   └────── feature/timetable-management
         │   │   │   │   │   │   └────────── feature/exam-management
         │   │   │   │   │   └────────────── feature/fee-management
         │   │   │   │   └────────────────── feature/attendance-management
         │   │   │   └────────────────────── feature/class-management
         │   │   └────────────────────────── feature/teacher-management
         │   └────────────────────────────── feature/student-management
         └────────────────────────────────── feature/auth-and-dashboard
```

---

### Step-by-Step Git Commands for Each Member

#### 1. Clone & Switch to `develop`
```bash
git clone <GITHUB_REPOSITORY_URL>
cd school-management-system
git checkout develop
git pull origin develop
```

#### 2. Create Your Feature Branch
```bash
# Example for Member 2:
git checkout -b feature/student-management
```

#### 3. Day-to-Day Coding & Committing
Work only in your assigned package and page folder:
```bash
git status
git add .
git commit -m "feat(student): added admission form and CRUD REST APIs"
```

#### 4. Syncing with `develop` Before Merging
To prevent merge conflicts, always pull the latest updates from `develop` into your feature branch before pushing:
```bash
git fetch origin
git merge origin/develop
```
- If Git flags any conflict: Open VS Code, accept current/incoming changes, stage the resolved files, and commit:
```bash
git add .
git commit -m "fix(merge): resolved conflicts with develop"
```

#### 5. Push to GitHub
```bash
git push -u origin feature/student-management
```

#### 6. Open a Pull Request (PR)
- Go to GitHub / GitLab.
- Open a Pull Request: **Base:** `develop` $\leftarrow$ **Compare:** `feature/student-management`.
- Require at least 1 peer review approval before merging into `develop`.

---

## 🎤 Tomorrow's Viva & Presentation Defense Guide

Each student must deliver a **3-minute walkthrough** of their functionality. Follow this exact 5-step blueprint:

```mermaid
flowchart LR
    A["1. DB Schema & DDL"] --> B["2. Spring JPA Entity"]
    B --> C["3. REST Service & Controller"]
    C --> D["4. React Component & Axios"]
    D --> E["5. Live UI Demo"]
```

### 1. Presentation Structure (3 Minutes per Member)
1. **0:00 - 0:30 (Module Scope):** State your assigned module, feature branch name, and business objective.
2. **0:30 - 1:15 (Architecture & Code):**
   - Show your PostgreSQL table definition.
   - Show your Spring Boot `@Entity`, JPA `@Repository`, and `@RestController`.
   - Show your React component and Axios API call inside `useEffect` or form submit handler.
3. **1:15 - 2:15 (Live Demonstration):**
   - Perform a live action in the browser (e.g. submit a form, filter records).
   - Switch to pgAdmin / terminal and show the new record in the PostgreSQL table.
4. **2:15 - 3:00 (Git & Teamwork Explanation):**
   - Explain how you branched from `develop`, made atomic commits, resolved any conflicts, and submitted your PR.

---

### 2. High-Frequency Technical Questions & Ideal Answers

#### Q1: "Why did you use Spring Boot for the backend?"
> *"Spring Boot provides an enterprise-ready environment with embedded Tomcat, dependency injection, and automatic configuration. With Spring Data JPA, we write clean repository interfaces without error-prone raw SQL queries, speeding up collaborative development."*

#### Q2: "How does React communicate with your Spring Boot backend?"
> *"React makes asynchronous HTTP requests using Axios. We created a centralized Axios client with request interceptors that automatically attach our JWT Bearer token to the Authorization header for protected endpoints."*

#### Q3: "How do you avoid CORS (Cross-Origin Resource Sharing) errors?"
> *"Our React app runs on port 5173/3000 while Spring Boot runs on 8080. We resolved CORS by configuring a global `WebMvcConfigurer` bean in Spring Boot specifying `allowedOrigins("http://localhost:5173")` and allowed HTTP methods (`GET`, `POST`, `PUT`, `DELETE`)."*

#### Q4: "Why use Git branching instead of pushing directly to main?"
> *"Committing directly to `main` causes collisions and breaks working code. Following GitFlow, `main` contains production-ready releases, `develop` serves as the integration branch, and our 9 `feature/*` branches allowed all of us to build and test our modules independently without overwriting each other's work."*

#### Q5: "What role did AI coding assistants play in your project?"
> *"We utilized AI assistants (such as Antigravity, Claude, Codex) for boilerplate scaffolding, regex generation, and debugging complex JPA queries. We verified and tested every piece of generated code to ensure architectural consistency, data integrity, and strict adherence to our relational schema."*

---

### 🤝 Team Collaboration Agreement
- **Main Integration Branch:** `develop`
- **Release Branch:** `main`
- **Code Reviews:** Mandatory before merging any PR into `develop`.
- **Zero-Overwrite Rule:** No member edits files outside their designated module package or page folder without mutual consent.
