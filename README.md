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

## Code0 Usage

Code0 (CodeZero) was used during development to review the project
architecture, understand implementation, identify potential issues,
and plan testing activities.

The following activities were performed:

1. **Authentication Code Review**
   - Reviewed password hashing, JWT generation, and authentication middleware.
   - Identified security improvements and validation gaps.

2. **Backend API Review**
   - Reviewed API endpoints, HTTP methods, request bodies, responses,
     and authentication requirements.

3. **MongoDB Schema Review**
   - Examined User, Department, Event, Registration, TShirt,
     and TShirtOrder models and their relationships.

4. **Frontend Architecture Review**
   - Reviewed React components, routing, filtering, assets,
     and page structure.

5. **Testing and Debugging Review**
   - Reviewed existing tests and identified missing automated tests,
     frontend-backend integration gaps, and manual testing scenarios.

These activities were primarily code reviews and analysis.
No code modifications were made through these review activities.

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

## Testing

The following manual tests were performed using Postman:

- GET /api/events – Successfully retrieved the events list.
- POST /api/auth/register – Successfully registered a test user.
- POST /api/auth/login – Successfully authenticated a user and generated a JWT.
- POST /api/events without a valid token – Rejected the request with an authentication error.

MongoDB Compass was used to verify the CampusVerse database
and its collections.

The frontend production build was also tested successfully.

## Project Status

CampusVerse is a functional project prototype demonstrating
college event discovery, department-wise merchandise browsing,
backend authentication, and role-based API access.

The frontend and backend have been developed as separate modules,
with their respective functionality tested independently.

The project is designed with scope for future enhancements,
including complete event registration, payment integration,
and deployment.