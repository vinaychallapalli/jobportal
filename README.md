# React Job Portal

A full-stack job portal application built with React, Node.js, Express, and MongoDB. Employers can post jobs and manage applications, while job seekers can browse, apply, and track their applications.

## Tech Stack

**Frontend:** React 19, Vite 6, React Router DOM 7, Axios, React Hot Toast, React Icons

**Backend:** Node.js 22+, Express 5, MongoDB (Mongoose 9), JWT, Cloudinary 2, bcrypt 6

## Features

- **Authentication** - Register/Login with JWT-based auth and HTTP-only cookies
- **Role-Based Access** - Two roles: Job Seeker and Employer
- **Job Management** - Post, update, delete, and browse jobs (Employers)
- **Job Applications** - Apply with resume upload, view/delete applications (Job Seekers)
- **Resume Upload** - Cloudinary integration for resume storage
- **Responsive UI** - Modern interface with navbar, footer, and toast notifications

## Project Structure

```
react-job-portal/
├── backend/
│   ├── controllers/       # Route handlers
│   ├── database/          # MongoDB connection
│   ├── middlewares/        # Auth, error handling, async wrapper
│   ├── models/            # Mongoose schemas (User, Job, Application)
│   ├── routes/            # API routes
│   ├── utils/             # JWT token utility
│   ├── app.js             # Express app config
│   └── server.js          # Server entry point
└── frontend/
    └── src/
        ├── components/
        │   ├── Application/   # Application form, MyApplications, ResumeModal
        │   ├── Auth/          # Login, Register
        │   ├── Home/          # HeroSection, PopularCategories, PopularCompanies, HowItWorks
        │   ├── Job/           # Jobs, JobDetails, PostJob, MyJobs
        │   ├── Layout/        # Navbar, Footer
        │   └── NotFound/      # 404 page
        ├── App.jsx            # Routes and auth check
        └── main.jsx           # Context provider
```

## API Endpoints

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/user/register` | Register a new user |
| POST | `/api/v1/user/login` | Login |
| GET | `/api/v1/user/logout` | Logout |
| GET | `/api/v1/user/getuser` | Get current user (auth required) |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/job/getall` | Get all active jobs |
| POST | `/api/v1/job/post` | Post a job (Employer) |
| GET | `/api/v1/job/getmyjobs` | Get employer's jobs |
| PUT | `/api/v1/job/update/:id` | Update a job |
| DELETE | `/api/v1/job/delete/:id` | Delete a job |
| GET | `/api/v1/job/:id` | Get single job |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/application/post` | Submit application (Job Seeker) |
| GET | `/api/v1/application/employer/getall` | Get employer's received applications |
| GET | `/api/v1/application/jobseeker/getall` | Get job seeker's applications |
| DELETE | `/api/v1/application/delete/:id` | Delete an application |

## Getting Started

### Prerequisites
- Node.js (v22+)
- MongoDB
- Cloudinary account

### Environment Variables

Create a `.env` file in `backend/`:

```
PORT=4000
DB_URL=mongodb://localhost:27017/Job_Portal
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Create a `.env` file in `frontend/`:

```
VITE_API_URL=http://localhost:4000/api/v1
```

### Installation

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:4000`.
