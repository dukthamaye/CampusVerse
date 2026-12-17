# CampusVerse

A World of Campus Activities.

CampusVerse is a college event management platform designed to showcase campus events and department merchandise in one place.

## Features

- Home page showcasing upcoming campus activities.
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

CampusVerse/
|
|-- backend/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|
|-- frontend/
|   |-- public/
|   |   |-- posters/
|   |   |-- tshirts/
|   |-- src/
|   |-- package.json
|
|-- .gitignore
|-- README.md

## Prerequisites

- Node.js and npm
- MongoDB
- Git

## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

cd CampusVerse

### 2. Setup the backend

cd backend

npm install

Create a `.env` file inside the backend folder and add:

JWT_SECRET=your_own_secure_secret

### 3. Start the backend

npm start

The backend runs on:

http://localhost:5000

### 4. Setup the frontend

Open another terminal:

cd frontend

npm install

npm run dev

The frontend runs on:

http://localhost:5173

## Production Build

To generate the frontend production build:

cd frontend

npm run build

The generated files will be available in the frontend/dist folder.

## Database

CampusVerse uses MongoDB with the local database connection configured in the backend.

Database name: campusverse

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes validate authentication tokens.
- Environment variables are excluded from Git.

## Project Status

CampusVerse frontend and backend development is complete. Final testing and deployment preparation are in progress.
