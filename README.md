
---

# 🧠 Online Learning Platform – Backend

This is the **backend server** for the **Online Learning Platform**, built using **Node.js**, **Express**, and **MongoDB**.
It handles authentication, course management, and chat-based AI assistant responses.

---

## 🚀 Features

* **User Authentication (JWT-based)**

  * Register and Login for Students and Instructors
  * Role-based authorization

* **Course Management**

  * Create, Update, Delete Courses
  * Enroll Students in Courses
  * Fetch Enrolled Courses

* **Chat AI Assistant**

  * Handles user prompts via a simple `/api/chat` endpoint
  * Integrates with a chat service (e.g., OpenAI API)

---

## 🛠️ Tech Stack

| Layer             | Technology           |
| ----------------- | -------------------- |
| Backend Framework | Node.js + Express.js |
| Database          | MongoDB + Mongoose   |
| Authentication    | JSON Web Token (JWT) |
| HTTP Client       | Axios                |
| Language          | JavaScript (ES6+)    |

---

## 📁 Project Structure

```
backend/
├── controllers/
│   ├── authController.js
│   ├── chatController.js
│   └── courseController.js
│
├── services/
│   ├── authService.js
│   ├── chatService.js
│   └── courseService.js
│
├── utils/
│   └── generateToken.js
│
├── models/
│   ├── userModel.js
│   └── courseModel.js
│
├── routes/
│   ├── authRoutes.js
│   ├── chatRoutes.js
│   └── courseRoutes.js
│
├── server.js
└── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SachinthaNimesh370/Online-Learning-Platform-API.git
cd Online-Learning-Platform-API
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file in the root folder:

```bash
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key  # if using chat feature
```

### 4. Run the Server

```bash
npm start
```

The server will run on:
**[http://localhost:5000](http://localhost:5000)**

---

## 🔐 Authentication Endpoints

| Method   | Endpoint             | Description             |
| -------- | -------------------- | ----------------------- |
| **POST** | `/api/auth/register` | Register a new user     |
| **POST** | `/api/auth/login`    | Login and get JWT token |

**Example Request:**

```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "role": "student"
}
```

**Example Response:**

```json
{
  "_id": "652f1b1234abcd",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "eyJhbGci..."
}
```

---

## 🧩 Course Endpoints

| Method     | Endpoint                  | Description          | Auth       |
| ---------- | ------------------------- | -------------------- | ---------- |
| **POST**   | `/api/courses`            | Create a new course  | Instructor |
| **GET**    | `/api/courses`            | Get all courses      | Public     |
| **GET**    | `/api/courses/:id`        | Get course by ID     | Public     |
| **PUT**    | `/api/courses/:id`        | Update a course      | Instructor |
| **DELETE** | `/api/courses/:id`        | Delete a course      | Instructor |
| **POST**   | `/api/courses/:id/enroll` | Enroll in a course   | Student    |
| **GET**    | `/api/courses/enrolled`   | Get enrolled courses | Student    |

---

## 💬 Chat Endpoint

| Method   | Endpoint    | Description                            |
| -------- | ----------- | -------------------------------------- |
| **POST** | `/api/chat` | Send a chat prompt and get AI response |

**Example Request:**

```json
{
  "prompt": "Explain what is React.js"
}
```

**Example Response:**

```json
{
  "reply": "React.js is a JavaScript library used for building user interfaces..."
}
```

---

## 🧱 Controllers Overview

### 🔑 `authController.js`

Handles user registration and login.
Generates a JWT token for authentication.

### 💬 `chatController.js`

Handles user chat prompts via the chat service.
Validates input and returns AI-generated responses.

### 🎓 `courseController.js`

Manages course CRUD operations and enrollment logic.

---

## 🧠 Services Overview

* **authService.js** – Handles user creation, password hashing, and validation.
* **chatService.js** – Connects to AI API (like OpenAI) for generating responses.
* **courseService.js** – Handles all database operations related to courses.

---


