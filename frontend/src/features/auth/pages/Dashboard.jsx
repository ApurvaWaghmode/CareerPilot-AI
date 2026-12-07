
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../../components/layouts/DashboardLayout.jsx";
import { useAuth } from "../hooks/use.Auth";

import { getMyReports } from "../../interview/services/api";

import "./dashboard.scss";

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await getMyReports();
                setReports(data.reports || []);
            } catch (error) {
                console.error("Unable to fetch reports:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const averageScore = reports.length
        ? Math.round(
            reports.reduce(
                (total, report) => total + (report.matchScore || 0),
                0
            ) / reports.length
        )
        : 0;

    return (
        <DashboardLayout
            title="Dashboard"
            description="Your personal career development workspace"
        >

            <section className="dashboard-welcome">

                <div>
                    <p className="welcome-label">YOUR CAREER JOURNEY</p>

                    <h1>
                        Welcome back, {user?.username || "User"}!
                    </h1>

                    <p>
                        Analyze your resume, identify skill gaps and
                        prepare for your next opportunity.
                    </p>

                    <button
                        onClick={() => navigate("/interview")}
                        className="primary-dashboard-btn"
                    >
                        ✧ Generate New Report
                    </button>
                </div>

            </section>

            <section className="dashboard-stats">

                <div className="stat-card">
                    <div className="stat-icon">▤</div>
                    <p>Total Reports</p>
                    <h2>{loading ? "..." : reports.length}</h2>
                    <span>Reports generated</span>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">◎</div>
                    <p>Average Match Score</p>
                    <h2>{loading ? "..." : `${averageScore}%`}</h2>
                    <span>Across your reports</span>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">✧</div>
                    <p>Latest Report</p>
                    <h2>
                        {loading
                            ? "..."
                            : reports.length
                                ? `${reports[0].matchScore || 0}%`
                                : "--"}
                    </h2>
                    <span>Most recent match score</span>
                </div>

            </section>

            <section className="dashboard-section">

                <div className="section-heading">
                    <div>
                        <h2>Recent Reports</h2>
                        <p>Your latest AI-powered resume analyses</p>
                    </div>

                    <button
                        className="view-all-btn"
                        onClick={() => navigate("/interview/my-reports")}
                    >
                        View All →
                    </button>
                </div>

                {loading ? (
                    <p className="dashboard-message">
                        Loading your reports...
                    </p>
                ) : reports.length === 0 ? (

                    <div className="empty-reports">
                        <div>✧</div>
                        <h3>No reports yet</h3>
                        <p>
                            Generate your first AI resume analysis
                            to get started.
                        </p>

                        <button
                            onClick={() => navigate("/interview")}
                            className="primary-dashboard-btn"
                        >
                            Generate Your First Report
                        </button>
                    </div>

                ) : (

                    <div className="recent-report-list">

                        {reports.slice(0, 3).map((report) => (

                            <div
                                className="recent-report-card"
                                key={report._id}
                            >

                                <div className="report-file-icon">
                                    ▤
                                </div>

                                <div className="recent-report-info">
                                    <h3>
                                        {report.jobDescription
                                            ? report.jobDescription.slice(0, 55)
                                            : "Resume Analysis"}
                                        {report.jobDescription?.length > 55
                                            ? "..."
                                            : ""}
                                    </h3>

                                    <p>
                                        {report.createdAt
                                            ? new Date(
                                                report.createdAt
                                            ).toLocaleDateString()
                                            : "Date unavailable"}
                                    </p>
                                </div>

                                <div className="recent-report-score">
                                    <strong>
                                        {report.matchScore || 0}%
                                    </strong>
                                    <span>Match</span>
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

                    </div>

                )}

            </section>

        </DashboardLayout>
    );
};

export default Dashboard;
