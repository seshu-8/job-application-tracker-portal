# ⚡ JobTrackr — Job Application Tracker Portal

> A full-stack MERN application to track your job applications with a neon cyberpunk dashboard.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-00f5ff?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-39ff14?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-ff2d78?style=flat-square)

---

## 🚀 Demo

> **Demo credentials** (no signup needed):
> - Email: `demo@jobtrackr.io`
> - Password: `demo123`

---

## 📌 Features

- 🔐 JWT Authentication (register / login / logout)
- ⚡ Quick Demo Login (no backend required for preview)
- 📊 Dashboard with stats — Total, Interviews, Offers, Rejected
- 🗂 Track applications with status: Wishlisted → Applied → Interview → Offer / Rejected
- 🔍 Search and filter by company, role, location
- ✏️ Add / Edit / Delete job applications
- 💾 MongoDB persistent storage
- 📱 Responsive neon cyberpunk UI (dark theme)

---

## 🛠 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, React Router v6, Vite     |
| Styling   | Custom CSS (neon theme), Google Fonts |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB Atlas + Mongoose            |
| Auth      | JWT + bcryptjs                      |
| HTTP      | Axios with interceptors             |

---

## 📁 Folder Structure

```
Job-Application-Tracker-Portal/
├── client/
│   ├── src/
│   │   ├── api/axios.js          ← Axios instance + JWT interceptor
│   │   ├── context/AuthContext.jsx ← Global auth state
│   │   ├── pages/
│   │   │   ├── Login.jsx / .css  ← Login + Register + Demo
│   │   │   ├── Dashboard.jsx     ← Stats + Pipeline + Recent
│   │   │   ├── JobList.jsx       ← All jobs with search/filter
│   │   │   └── AddJob.jsx        ← Add / Edit form
│   │   ├── components/
│   │   │   ├── Navbar.jsx        ← Navigation bar
│   │   │   ├── JobCard.jsx       ← Job entry card
│   │   │   └── StatusBadge.jsx   ← Colored status pill
│   │   ├── App.jsx               ← Routes + Protected routes
│   │   ├── main.jsx              ← Entry point
│   │   └── index.css             ← Neon theme variables
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── config/db.js              ← MongoDB connection
│   ├── models/User.js            ← User schema + bcrypt
│   ├── models/Job.js             ← Job schema
│   ├── controllers/authController.js ← Register, Login, GetMe
│   ├── controllers/jobController.js  ← CRUD + Stats
│   ├── middleware/authMiddleware.js  ← JWT protection
│   ├── routes/authRoutes.js
│   ├── routes/jobRoutes.js
│   ├── server.js                 ← Express entry point
│   ├── .env.example              ← Env template (safe to commit)
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/job-application-tracker-portal.git
cd job-application-tracker-portal
```

### 2. Backend setup
```bash
cd server
cp .env.example .env       # Fill in your MONGO_URI and JWT_SECRET
npm install
npm run dev                # Runs on http://localhost:5000
```

### 3. Frontend setup
```bash
cd client
npm install
npm run dev                # Runs on http://localhost:5173
```

### 4. Environment Variables (`server/.env`)
```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/job-tracker
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
CLIENT_URL=http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint             | Auth | Description          |
|--------|----------------------|------|----------------------|
| POST   | /api/auth/register   | ❌   | Register new user    |
| POST   | /api/auth/login      | ❌   | Login + get token    |
| GET    | /api/auth/me         | ✅   | Get logged-in user   |
| GET    | /api/jobs            | ✅   | Get all jobs         |
| POST   | /api/jobs            | ✅   | Add new job          |
| GET    | /api/jobs/:id        | ✅   | Get single job       |
| PUT    | /api/jobs/:id        | ✅   | Update job           |
| DELETE | /api/jobs/:id        | ✅   | Delete job           |
| GET    | /api/jobs/stats      | ✅   | Get status counts    |

---

## 📸 Screenshots to Capture for GitHub

- [ ] Login page (neon theme, demo credentials visible)
- [ ] Dashboard (stats + pipeline bars)
- [ ] Applications list (with filters)
- [ ] Add Job form
- [ ] MongoDB Atlas — collections view
- [ ] Postman API test screenshot

---

## 💡 Learning Outcomes

- Built a full-stack MERN application from scratch
- Implemented JWT authentication with bcrypt password hashing
- Designed RESTful APIs with Express + Mongoose
- Created a responsive dark/neon UI with pure CSS
- Used React Context API for global state management
- Deployed with environment variable best practices

---

## 🎯 GitHub Tags

`mern-stack` `react` `nodejs` `mongodb` `express` `jwt-auth` `job-tracker` `full-stack` `portfolio-project` `student-project`

---

## 👨‍💻 Author

Built as a full-stack course project — proof of work for MERN Stack Developer roles.
