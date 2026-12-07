import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getInterviewReportById } from "../services/api";
import { useAuth } from "../../auth/hooks/use.Auth";


import "./interview.scss";

const Interview = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const { handleLogout } = useAuth();

    const [report, setReport] = useState(null);
    const [activeSection, setActiveSection] = useState("technical");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch report from MongoDB
    useEffect(() => {

        const fetchReport = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getInterviewReportById(id);

                setReport(response.report);

            } catch (error) {
                console.error("Report fetching failed:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load this report."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchReport();

    }, [id]);


    // Logout
    const logoutUser = async () => {
        await handleLogout();
        navigate("/login", { replace: true });
    };


    // Loading state
    if (loading) {
        return <div className="report-error">Loading your report...</div>;
    }


    // Error state
    if (error || !report) {
        return (
            <div className="report-error">
                <h2>Report Not Found</h2>
                <p>{error || "This report could not be found."}</p>

                <button onClick={() => navigate("/interview/my-reports")}>
                    My Reports
                </button>
            </div>
        );
    }


    // Render report content
    const renderContent = () => {

        switch (activeSection) {

            case "technical":
                return (
                    <div className="content-section">
                        <h2>Technical Interview Questions</h2>

                        <p className="section-subtitle">
                            AI-generated technical questions based on your resume.
                        </p>

                        {report.technicalQuestions?.map((item, index) => (
                            <div className="question-card" key={index}>
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                <p>
                                    <strong>What interviewer expects:</strong>
                                    <br />
                                    {item.intention}
                                </p>

                                <div className="answer">
                                    <strong>Suggested Answer</strong>
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                );


            case "behavioral":
                return (
                    <div className="content-section">
                        <h2>Behavioral Interview Questions</h2>

                        <p className="section-subtitle">
                            Prepare for HR and behavioral interview rounds.
                        </p>

                        {report.behavioralQuestions?.map((item, index) => (
                            <div className="question-card" key={index}>
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                <p>
                                    <strong>What interviewer expects:</strong>
                                    <br />
                                    {item.intention}
                                </p>

                                <div className="answer">
                                    <strong>Suggested Answer</strong>
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                );


            case "roadmap":
                return (
                    <div className="content-section">
                        <h2>Your Preparation Roadmap</h2>

                        <p className="section-subtitle">
                            Follow this AI-generated preparation plan.
                        </p>

                        {report.preparationPlan?.map((item, index) => (
                            <div className="roadmap-card" key={index}>
                                <span className="day-badge">
                                    Day {item.day}
                                </span>

                                <h3>{item.focus}</h3>

                                <ul>
                                    {item.tasks?.map((task, i) => (
                                        <li key={i}>{task}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                );


            default:
                return null;
        }
    };


    return (
        <main className="interview-dashboard">

            {/* LEFT SIDEBAR */}
            <aside className="left-sidebar">

                <h2>CareerPilot AI</h2>

                <p className="sidebar-label">YOUR REPORT</p>

                <button
                    className={activeSection === "technical" ? "active" : ""}
                    onClick={() => setActiveSection("technical")}
                >
                    💻 Technical Questions
                </button>

                <button
                    className={activeSection === "behavioral" ? "active" : ""}
                    onClick={() => setActiveSection("behavioral")}
                >
                    👤 Behavioral Questions
                </button>

                <button
                    className={activeSection === "roadmap" ? "active" : ""}
                    onClick={() => setActiveSection("roadmap")}
                >
                    🗺️ Preparation Roadmap
                </button>

                <button
                    className="back-btn"
                    onClick={() => navigate("/interview")}
                >
                    + Generate New Report
                </button>

                <button
                    onClick={() => navigate("/interview/my-reports")}
                >
                    📁 My Reports
                </button>

                <button onClick={logoutUser}>
                    🚪 Logout
                </button>

            </aside>


            {/* MAIN CONTENT */}
            <section className="main-content">

                <div className="report-header">
                    <span>AI GENERATED REPORT</span>

                    <h1>Your Interview Preparation</h1>

                    <p>
                        Personalized guidance to help you become job ready.
                    </p>
                </div>


                <div className="match-score">

                    <div>
                        <h3>Resume Match Score</h3>

                        <p>
                            How well your resume matches the target job.
                        </p>
                    </div>

                    <strong>{report.matchScore ?? 0}%</strong>

                </div>

                {renderContent()}

            </section>


            {/* RIGHT SIDEBAR */}
            <aside className="right-sidebar">

                <h3>Skill Gaps</h3>

                <p className="sidebar-description">
                    Skills you should improve for your target role.
                </p>

                {report.skillGaps?.length > 0 ? (

                    report.skillGaps.map((item, index) => (
                        <div className="skill-item" key={index}>

                            <span>{item.skill}</span>

                            <small className={`severity ${item.severity}`}>
                                {item.severity}
                            </small>

                        </div>
                    ))

                ) : (
                    <p>No skill gaps identified.</p>
                )}

            </aside>

        </main>
    );
};

export default Interview;