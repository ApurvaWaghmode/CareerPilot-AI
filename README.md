# 🚀 CareerPilot AI

### AI-Powered Resume Analyzer & Interview Preparation Platform

CareerPilot AI is an intelligent career preparation platform designed to help job seekers improve their resumes, identify skill gaps, and prepare for technical interviews using Artificial Intelligence.

The platform analyzes resumes against job descriptions and generates personalized insights to help candidates understand how well their profiles match their desired roles.

---

## 🌐 Project Preview

<!-- Replace these image paths with your actual screenshots -->

### Landing Page
![CareerPilot AI Landing Page](screenshots/landing-page.png)

### Authentication

| Login | Register |
|---|---|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

### Dashboard

![Dashboard](screenshots/dashboard.png)

### AI Resume Analysis

![Resume Analysis](screenshots/resume-analysis.png)

### Interview Preparation Report

![Interview Report](screenshots/interview-report.png)

### My Reports

![My Reports](screenshots/my-reports.png)

---

## ✨ Key Features

### 1. AI Resume Analysis
- Upload your resume in PDF format.
- Provide a target job description.
- Analyze resume content using Gemini AI.
- Generate structured resume analysis reports.

### 2. Skill Gap Detection
- Identify skills mentioned in the job description.
- Compare required skills with resume skills.
- Highlight missing or weaker skill areas.
- Get insights to improve your profile.

### 3. AI Interview Preparation
- Generate personalized interview preparation content.
- Prepare based on resume information and target job requirements.
- Receive structured interview reports.

### 4. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.
- HTTP-only authentication cookies.

### 5. My Reports
- Save generated interview reports.
- Retrieve previously generated reports.
- Access reports through the dashboard.

### 6. Resume Builder
- Resume Builder section planned for a future release.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- React Router DOM
- Axios
- SCSS
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt.js
- Multer
- PDF Processing

### Database
- MongoDB
- Mongoose

### AI Integration
- Google Gemini API
- Zod
- zod-to-json-schema

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- npm

---

## 🏗️ Project Architecture

```text
CareerPilot-AI/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── blacklist.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   │
│   │   └── services/
│   │       └── ai.services.js
│   │
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── features/
│       ├── main.jsx
│       └── app.routes.jsx
│
├── screenshots/
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ApurvaWaghmode/CareerPilot-AI.git
```

```bash
cd CareerPilot-AI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Configure the following environment variables according to your backend code:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

If your application uses additional environment variables, configure those too.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Configure the frontend API URL using the environment variable expected by your Axios configuration.

Start the frontend:

```bash
npm run dev
```

The application will be available at the local Vite development URL displayed in your terminal.

---

## 🔐 Security

- Passwords are hashed before storage.
- Authentication uses JWT.
- Protected routes restrict unauthorized access.
- Sensitive credentials are stored in environment variables.
- Environment files are excluded from Git.

**Never commit API keys, database credentials, or `.env` files to GitHub.**

---

## 🚀 Future Enhancements

- AI-powered Resume Builder.
- Multiple professional resume templates.
- Downloadable resumes in PDF format.
- Resume scoring and optimization suggestions.
- More advanced interview question generation.
- Additional career preparation features.

---

## 👩‍💻 Author

**Apurva Waghmode**

B.Tech Computer Science and Engineering (Data Science)

KIT College of Engineering, Kolhapur

- GitHub: https://github.com/ApurvaWaghmode

---

## ⭐ Support

If you find this project interesting, consider giving it a ⭐ on GitHub!

---

**CareerPilot AI — Build Your Career. Prepare for Success.**
