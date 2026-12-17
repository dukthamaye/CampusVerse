# CampusVerse

**A World of Campus Activities.**

CampusVerse is a college event management platform designed to showcase campus events and department merchandise in one place.

**GitHub Repository:** https://github.com/dukthamaye/CampusVerse

## Features

- Home page showcasing campus activities.
- Browse events across CSE, IT, EEE and MECH departments.
- Filter events by department and category.
- View individual event details and posters.
- Browse department-wise T-shirt designs.
- Student registration and login APIs.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- Role-based restrictions for event creation.

## Technology Stack

### Frontend
- React
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

## Project Structure

```text
CampusVerse/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   ├── posters/
│   │   └── tshirts/
│   ├── src/
│   └── package.json
├── .gitignore
├── README.md
└── package.json
```

## Prerequisites

- Node.js and npm
- MongoDB
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/dukthamaye/CampusVerse.git
cd CampusVerse
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
JWT_SECRET=your_own_secure_secret
```

Use your own secure secret. Never upload the actual `.env` file to GitHub.

### 3. Start the backend

```bash
npm start
```

Backend runs at `http://localhost:5000`.

### 4. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Production Build

To generate the frontend production build:

```bash
cd frontend
npm run build
```

The generated files will be available in `frontend/dist`.

## Database

CampusVerse uses MongoDB with the local database connection configured in the backend.

Database name: `campusverse`

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes validate authentication tokens.
- Environment variables are excluded from Git.

## Project Status

Development completed. Frontend production build and backend API functionality have been tested separately. Deployment has not yet been completed.
