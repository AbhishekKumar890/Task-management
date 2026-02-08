# Task Management System

A complete Task Management System with role-based access control, drag-and-drop task stages, and notifications.

## Tech Stack

- **Frontend:** React (JavaScript) with Vite
- **Backend:** Node.js + Express (JavaScript)
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT (Email + Password)

## Features

- **Role-based Access Control:** Admin and User roles with different permissions
- **Drag-and-Drop:** Move tasks between stages using HTML5 Drag & Drop API
- **Notifications:** In-app notifications when tasks are assigned
- **User Management:** Admins can create and manage users
- **Stage Management:** Admins can create and manage task stages
- **Task Management:** Full CRUD for tasks with assignment

---

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or a cloud instance)

### 1. Clone and Navigate

```bash
cd /taskmanager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (or use the default one created):

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN_DAYS=
```

Seed the database with admin user and default stages:

```bash
node seed.js
```

This creates:

- **Admin user:** `admin@taskmanager.com` / `admin123`
- **Default stages:** To Do, In Progress, Review, Done

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:3000`

---

## Default Credentials

| Role  | Email                 | Password |
| ----- | --------------------- | -------- |
| Admin | admin@taskmanager.com | admin123 |

---

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register user (Admin only)
- `GET /api/auth/me` - Get current user

### Users (Admin Only)

- `GET /api/users` - Get all users
- `POST /api/users` - Create user

### Stages

- `GET /api/stages` - Get all stages
- `POST /api/stages` - Create stage (Admin only)
- `PUT /api/stages/:id` - Update stage (Admin only)

### Tasks

- `GET /api/tasks` - Get tasks (Admin: all, User: assigned only)
- `POST /api/tasks` - Create task (Admin only)
- `PUT /api/tasks/:id/stage` - Update task stage

### Notifications

- `GET /api/notifications` - Get user's notifications
- `PUT /api/notifications/:id/read` - Mark notification as read

---

## Project Structure

```
/backend
  /src/config         # Configuration
  /src/models         # Mongoose schemas
  /src/controllers    # Business Logic
  /src/routes         # Express routes
  /src/middleware     # Auth & role middleware
  /src/utils          # Utility files
  server.js           # Entry point
  seed.js             # Database seeder

/frontend
  /src
    /components   # Reusable components
    /context      # React context (Auth)
    /pages        # Page components
    /services     # API service
    App.jsx       # Main app with routing
```
