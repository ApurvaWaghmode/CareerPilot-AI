import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyReports } from "../services/api";
import { useAuth } from "../../auth/hooks/use.Auth";

import "./myReports.scss";

const MyReports = () => {
    const navigate = useNavigate();
    const { handleLogout } = useAuth();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await getMyReports();
                setReports(response.reports || []);
            } catch (error) {
                console.error("Fetching reports failed:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch your reports."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const logoutUser = async () => {
        await handleLogout();
        navigate("/login", { replace: true });
    };

    return (
        <main className="my-reports-page">

            {/* HEADER */}
            <header className="reports-header">
                <h1>CareerPilot AI</h1>

                <div className="header-actions">
                    <button onClick={() => navigate("/interview")}>
                        + Generate New Report
                    </button>

                    <button onClick={logoutUser}>
                        Logout
                    </button>
                </div>
            </header>

            {/* PAGE TITLE */}
            <section className="reports-title">
                <span>YOUR CAREER DASHBOARD</span>

                <h2>My Reports</h2>

                <p>
                    Access all your previously generated interview reports.
                </p>
            </section>

            {/* REPORT LIST */}
            <section className="reports-list">

                {loading && <p>Loading your reports...</p>}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && reports.length === 0 && (
                    <div className="empty-reports">
                        <h3>No Reports Yet</h3>

                        <p>
                            Generate your first AI-powered career report.
                        </p>

                        <button
                            onClick={() => navigate("/interview")}
                        >
                            Generate Your First Report
                        </button>
                    </div>
                )}

                {!loading && reports.map((report) => (
                    <div className="report-item" key={report._id}>

                        <div className="report-info">
                            <h3>
                                {report.jobDescription
                                    ? report.jobDescription.substring(0, 65) +
                                      (report.jobDescription.length > 65
                                          ? "..."
                                          : "")
                                    : "Interview Preparation Report"}
                            </h3>

                            <p>
                                Generated on:{" "}
                                {new Date(
                                    report.createdAt
                                ).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="report-score">
                            <strong>
                                {report.matchScore ?? 0}%
                            </strong>

                            <span>Match Score</span>
                        </div>

                        <button
                            onClick={() =>
                                navigate(
                                    `/interview/report/${report._id}`
                                )
                            }
                        >
                            View Report →
                        </button>

                    </div>
                ))}

            </section>

        </main>
    );
};

export default MyReports;