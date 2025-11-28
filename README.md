# Task Management System (MERN Stack)

This project is a complete Task Management application built using the MERN stack (MongoDB, Express, React, Node.js). It fulfills the requirements for the internship project, covering core CRUD functionality, API integration, styling, searching, filtering, and performance optimization.

## Technologies Used

* **Frontend:** React (created via Vite), JavaScript, Bootstrap (for styling and responsiveness)
* **Backend:** Node.js, Express, MongoDB/Mongoose
* **Features Implemented:** CRUD, Search/Filter, Task Progress Tracking, Optimization (Debouncing), and Unit Testing (Jest).

## 🏃 Getting Started

### Prerequisites

* Node.js (v18+) and npm
* MongoDB Atlas account and connection URI

### 1. Backend Setup

1.  Navigate to the `backend` folder: `cd backend`
2.  Install dependencies: `npm install`
3.  **Setup Environment:** Create a file at `config/.env` in the root of the project and add your connection string (replace the placeholder):
    ```env
    MONGO_URI=mongodb+srv://task_manager_user:<PASSWORD>@cluster0.<HOST>.mongodb.net/?appName=Cluster0
    PORT=3000
    ```
4.  Start the backend server (runs on http://localhost:3000): `npm run dev`

### 2. Frontend Setup

1.  Navigate to the `frontend` folder: `cd frontend`
2.  Install dependencies: `npm install`
3.  Start the frontend application (runs on http://localhost:5173): `npm run dev`