# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

////

👉sample dummy credentials you can use for login in to project:

email: sunil12@gmail.com
password:1234567890

📘 Student Attendance Management System

A full-stack MERN (MongoDB, Express, React, Node.js) project with JWT Authentication, Student Attendance Tracking, and Summary Charts using Chart.js.

📌 Features
🔐 Authentication

Register (Teacher)

Login (Teacher)

JWT token stored in HttpOnly Cookie

Protected /students route (only accessible after login)

🧑‍🎓 Student Attendance

Add new students

Toggle status: Present / Absent

Auto updates in UI

📊 Summary Dashboard

Shows:

Total Students

Present Students

Absent Students

Visual Chart created using react-chartjs-2

🏗 Project Structure
project/
│── backend/
│ ├── models/
│ │ └── teacher.js
│ ├── server.js
│
│── frontend/
├── src/
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── Students.jsx
│ │ ├── Summary.jsx
│ ├── MainPage.jsx
│ └── App.jsx

Getting Started
1️⃣ Install Backend Dependencies

Go to backend folder:

cd backend
npm install express mongoose cors bcrypt jsonwebtoken cookie-parser

2️⃣ Install Frontend Dependencies

Go to frontend folder:

cd frontend
npm install axios react-router-dom bootstrap react-chartjs-2 chart.js

Backend (Node.js + Express)
✔ Connect MongoDB

Your code connects to:

mongodb://127.0.0.1:27017/school

All teacher (login/register) and student attendance data is stored here.

✔ Teacher Authentication Flow
Register API
POST /register

Hashes password using bcrypt

Saves teacher into DB

Login API
POST /login

Finds user by email

Compares password

Generates JWT token

Sends token in cookie

JWT Verification Middleware
verifyUser()

Checks:

If cookie exists

If token is valid

If not → return Token Not Available

Protected Route
GET /students

Only allowed when JWT is verified.

✔ Student Attendance API
Add New Student
POST /api/students

Default status = Absent

Get All Students
GET /api/students

Update Student Status
PUT /api/students/:id/status

Toggles Present/Absent

Get Summary
GET /api/summary

Returns:

{
"total": 10,
"present": 6,
"absent": 4
}

=> Frontend (React + Bootstrap)
✔ Register Page

Takes name, email, password

Sends data to /register

Redirects to Login page

✔ Login Page

Takes email, password

Sends data to /login

If success → redirects to /students

Includes text:

If you are not registered, please go to the registration page.

✔ Students Page

Checks JWT token

If no token → redirects to Login

Displays:

Add student input

Submit button

Go to Summary button

Student table

Each row has:

S.No

Name

Status button (Green = Present, Red = Absent)

Status toggles instantly via API.

✔ Summary Page

Shows chart with:

Value Meaning
Total Count of all students
Present Students marked present
Absent Students marked absent

Bar chart created using:

react-chartjs-2
chart.js

=> How to Run the Project
Start Backend:
cd backend
node server.js

Start Frontend:
cd frontend
npm run dev

Open in browser:
👉 http://localhost:5173

=> Test Credentials

After registering a teacher, use the same email/password in the login page.

=> Conclusion

This project teaches:

React Authentication Flow

JWT token handling with cookies

Protected routes

MongoDB CRUD operations

Attendance tracking system

Charts and analytics

Perfect for MERN beginners learning full-stack development!
