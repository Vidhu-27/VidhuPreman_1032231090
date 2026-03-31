# Student Portfolio Application using MERN Stack

This project implements the lab experiment for a full stack Student Portfolio application using:

- MongoDB
- Express.js
- React
- Node.js

The application supports full CRUD operations:

- Create a student portfolio
- Read and view all student portfolios
- Update an existing student portfolio
- Delete a student portfolio

## Project Structure

```text
mern-stack/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    └── student-portfolio/
        ├── public/
        ├── src/
        │   ├── components/
        │   │   ├── AddStudent.js
        │   │   ├── EditStudent.js
        │   │   └── ViewStudents.js
        │   ├── App.css
        │   ├── App.js
        │   ├── index.css
        │   └── index.js
        └── package.json
```

## Setup Instructions

### 1. Start MongoDB

Use MongoDB Compass or MongoDB Atlas. For local MongoDB, the backend defaults to:

```text
mongodb://127.0.0.1:27017/student_portfolio
```

If needed, copy `backend/.env.example` to `backend/.env` and update the values.

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Start backend server

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 4. Install frontend dependencies

```bash
cd frontend/student-portfolio
npm install
```

### 5. Start React frontend

```bash
npm start
```

The frontend runs on:

```text
http://localhost:3000
```

## CRUD Endpoints

- `GET /api/students` - View all students
- `GET /api/students/:id` - View one student
- `POST /api/students` - Add a new student
- `PUT /api/students/:id` - Update student details
- `DELETE /api/students/:id` - Delete a student

## Suggested Screenshots for the Lab Record

- Backend server running in the terminal
- MongoDB database collection with inserted student records
- React frontend home page
- Add student form submission
- Edit student record output
- Delete student record output

## Expected Output

A full stack Student Portfolio application where student data can be added, viewed, updated, and deleted successfully.
