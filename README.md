# Express Todo Backend

A simple Express + MongoDB backend for the todo app. This backend provides user authentication and task management APIs.

## 📦 Features

- User signup and login with JWT authentication
- Task creation, retrieval, update, and delete
- Request authorization with Bearer tokens
- MongoDB data storage

## 🚀 Getting Started

1. Install dependencies:

   ```bash
   cd /Users/rajendrabist/Desktop/todo-backend-main
   npm install
   ```

2. Create a `.env` file:

   ```env
   PORT=5001
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/authDB
   JWT_SECRET=my_secret
   ```

3. Start your local MongoDB server first, then start the backend:

   ```bash
   npm start
   ```

4. API base URL:
   - `http://localhost:5002`

## 🧩 Available Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Log in and receive a JWT token

### Tasks (protected)

- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/toggle` - Patch a task

## 🔐 Authorization

- Requests to `/api/tasks` endpoints require an `Authorization` header:
  ```http
  Authorization: Bearer <token>
  ```

## 📌 Notes

- Frontend proxy is configured in `todo-app/vite.config.js` to forward `/api` to `http://127.0.0.1:5002`
- Keep `.env` out of source control and use `.gitignore` to protect secrets
