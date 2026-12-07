import { Link } from "react-router-dom";
import "./landing.scss";

const Landing = () => {
    return (
        <div className="landing-page">

            {/* NAVBAR */}
            <nav className="landing-navbar">

                <Link to="/" className="landing-brand">
                    <div className="landing-brand-icon">C</div>

                    <span className="landing-brand-name">
                        CareerPilot <strong>AI</strong>
                    </span>
                </Link>

                <div className="landing-nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>
                </div>

                <div className="landing-auth-buttons">
                    <Link to="/login" className="landing-login">
                        Login
                    </Link>

                    <Link to="/register" className="landing-signup">
                        Get Started
                    </Link>
                </div>

            </nav>

            {/* HERO SECTION */}
            <section className="landing-hero" id="home">

                <div className="landing-hero-content">

                    <span className="landing-badge">
                        ✦ AI POWERED CAREER PLATFORM
                    </span>

                    <h1>
                        Build Your Career.
                        <br />
                        <span>Prepare for Success.</span>
                    </h1>

                    <p>
                        Analyze your resume, discover skill gaps,
                        improve your interview preparation and
                        move closer to your dream job with AI.
                    </p>

                    <div className="landing-hero-buttons">

                        <Link to="/register" className="landing-primary-btn">
                            Get Started Free →
                        </Link>

                        <Link to="/login" className="landing-secondary-btn">
                            Login to Account
                        </Link>

                    </div>

                    <div className="landing-trust">
                        ✦ Smart Resume Analysis
                        <span>✦</span>
                        AI Interview Preparation
                    </div>

                </div>

                {/* SINGLE AI DEMO PREVIEW CARD */}
                <div className="landing-hero-card">

                    <div className="preview-header">
                        <span>✦</span>
                        AI Career Analysis

                        <span className="preview-demo-badge">
                            DEMO PREVIEW
                        </span>
                    </div>

                    <div className="preview-score">
                        <div className="score-circle">
                            <div>
                                <h2>85%</h2>
                                <span>Sample Match Score</span>
                            </div>
                        </div>
                    </div>

                    <div className="preview-skills">

                        <h4>Skills Analysis</h4>

                        <div>
                            <span>React.js</span>
                            <strong>Strong</strong>
                        </div>

                        <div>
                            <span>Node.js</span>
                            <strong>Good</strong>
                        </div>

                        <div>
                            <span>System Design</span>
                            <strong>Improve</strong>
                        </div>

                    </div>

                    <div className="preview-footer">
                        ✦ Your career growth starts here.
                    </div>

                </div>

            </section>

            {/* FEATURES SECTION */}
            <section className="landing-features" id="features">

                <div className="landing-section-heading">

                    <span>WHAT WE OFFER</span>

                    <h2>Everything You Need to Grow</h2>

                    <p>
                        Your intelligent companion for career preparation.
                    </p>

                </div>

                <div className="landing-feature-grid">

                    <div className="landing-feature-card">
                        <span>✧</span>

                        <h3>AI Resume Analysis</h3>

                        <p>
                            Analyze your resume against job descriptions
                            and discover your match score.
                        </p>
                    </div>

                    <div className="landing-feature-card">
                        <span>⌘</span>

                        <h3>Skill Gap Detection</h3>

                        <p>
                            Identify missing skills and understand
                            what you need to improve.
                        </p>
                    </div>

                    <div className="landing-feature-card">
                        <span>▤</span>

                        <h3>Interview Preparation</h3>

                        <p>
                            Get technical questions, behavioral
                            questions and preparation roadmaps.
                        </p>
                    </div>

                    <div className="landing-feature-card">
                        <span>✎</span>

                        <h3>AI Resume Builder</h3>

                        <p>
                            Create professional, ATS-friendly resumes
                            that highlight your skills and experience.
                        </p>
                    </div>

                </div>

            </section>

            {/* ABOUT SECTION */}
            <section className="landing-about" id="about">

                <h2>Your Career. Your Growth. Your Future.</h2>

                <p>
                    CareerPilot AI helps job seekers understand their
                    strengths, improve their skills and prepare
                    confidently for opportunities.
                </p>

                <Link to="/register">
                    Start Your Journey →
                </Link>

            </section>

            {/* FOOTER */}
            <footer className="landing-footer">
                © 2026 CareerPilot AI. All rights reserved.
            </footer>

        </div>
    );
};

export default Landing;