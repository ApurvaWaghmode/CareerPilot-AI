import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";
import Dashboard from "./features/auth/pages/Dashboard.jsx";

import Protected from "./features/auth/components/Protected.jsx";
import Landing from "./features/landing/Landing.jsx";
import InterviewHome from "./features/interview/pages/Home.jsx";
import Interview from "./features/interview/pages/Interview.jsx";
import MyReports from "./features/interview/pages/MyReports.jsx";
import ResumeBuilder from "./features/resume-builder/pages/ResumeBuilder.jsx";
function AppRoutes() {
    return (
        <Routes>

            {/* Public routes */}
             <Route path="/" element={<Landing />} />
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route
                path="/dashboard"
                element={
                    <Protected>
                        <Dashboard />
                    </Protected>
                }
            />

            <Route
                path="/interview"
                element={
                    <Protected>
                        <InterviewHome />
                    </Protected>
                }
            />

            <Route
                path="/interview/my-reports"
                element={
                    <Protected>
                        <MyReports />
                    </Protected>
                }
            />

            <Route
                path="/interview/report/:id"
                element={
                    <Protected>
                        <Interview />
                    </Protected>
                }
            />

           <Route
            path="/resume-builder"
            element={
                <Protected>
                    <ResumeBuilder />
                </Protected>
            }
        />

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>

        
    );
}

export default AppRoutes;