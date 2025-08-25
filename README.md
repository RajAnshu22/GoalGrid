# Todo App - Full Stack

A minimal full-stack todo application built with React, Node.js, Express, and MongoDB Atlas.

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT (email + password)

## Setup Instructions

### 1. Create MongoDB Atlas Cluster
- Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a free account and cluster
- Get your connection string (replace `<password>` with your database user password)

### 2. Environment Variables
Copy `.env.example` to `.env` in both `server` and `client` directories and fill in your values:

```bash
# In /server/.env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000

# In /client/.env
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Install Dependencies
```bash
npm run install-all
```

### 4. Run the Application
```bash
npm run dev
```

### 5. Access the App
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Features

- User signup and login
- JWT authentication with localStorage
- Create, read, update, delete todos
- Mark todos as complete/incomplete
- Filter todos (All/Completed/Pending)
- Responsive design with Tailwind CSS

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task