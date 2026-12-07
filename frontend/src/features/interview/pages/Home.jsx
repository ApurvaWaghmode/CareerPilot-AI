import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../../components/layouts/DashboardLayout.jsx";
import { generateInterviewReport } from "../services/api";

import "./home.scss";

const Home = () => {
    const navigate = useNavigate();

    const [resume, setResume] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!resume) {
            setError("Please upload your resume.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const formData = new FormData();

            formData.append("resume", resume);
            formData.append("jobDescription", jobDescription);
            formData.append("selfDescription", selfDescription);

            const response = await generateInterviewReport(formData);

            console.log("GENERATE RESPONSE:", response);

            if (!response.report?._id) {
                throw new Error("Report ID is missing from backend response");
            }

            navigate(`/interview/report/${response.report._id}`);

        } catch (error) {
            console.error("Report generation failed:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to generate interview report. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout
            title="Generate Report"
            description="Analyze your resume and prepare for your next opportunity"
        >

            <main className="interview-home">

                {/* HERO SECTION */}

                <section className="hero-section">

                    <h1>
                        Make Yourself <span>Job Ready.</span>
                    </h1>

                    <p>
                        Your AI-powered career assistant. Analyze your resume,
                        identify skill gaps and prepare for your dream job.
                    </p>

                </section>


                {/* REPORT GENERATION FORM */}

                <section className="report-section">

                    <div className="section-heading">

                        <div>
                            <h2>Generate Your Career Report</h2>

                            <p>
                                Provide your details to get your personalized AI report.
                            </p>
                        </div>

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="form-grid">

                            {/* JOB DESCRIPTION */}

                            <div className="form-card">

                                <label htmlFor="jobDescription">
                                    Job Description
                                </label>

                                <textarea
                                    id="jobDescription"
                                    name="jobDescription"
                                    placeholder="Paste your target job description..."
                                    value={jobDescription}
                                    onChange={(e) =>
                                        setJobDescription(e.target.value)
                                    }
                                    required
                                />

                            </div>


                            {/* RESUME AND SELF DESCRIPTION */}

                            <div className="form-card">

                                <div className="upload-group">

                                    <label htmlFor="resume">
                                        Upload Your Resume
                                    </label>

                                    <input
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        accept=".pdf,application/pdf"
                                        onChange={(e) =>
                                            setResume(e.target.files[0] || null)
                                        }
                                        required
                                    />

                                    <small>
                                        PDF format · Maximum file size 3 MB
                                    </small>

                                </div>


                                <div className="description-group">

                                    <label htmlFor="selfDescription">
                                        About Yourself
                                    </label>

                                    <textarea
                                        id="selfDescription"
                                        name="selfDescription"
                                        placeholder="Introduce yourself, your skills, projects and career goals..."
                                        value={selfDescription}
                                        onChange={(e) =>
                                            setSelfDescription(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                            </div>

                        </div>


                        {/* ERROR MESSAGE */}

                        {error && (
                            <p className="error-message">
                                {error}
                            </p>
                        )}


                        {/* GENERATE BUTTON */}

                        <button
                            type="submit"
                            className="generate-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Generating Your Report..."
                                : "✦ Generate My Career Report"}
                        </button>


                        {/* PRIVACY NOTE */}

                        <p className="privacy-note">
                            🔒 Your resume and personal information are used
                            to generate your personalized career report.
                        </p>

                    </form>

                </section>

            </main>

        </DashboardLayout>
    );
};

export default Home;