import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../features/auth/hooks/use.Auth";
import "./Sidebar.scss";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { handleLogout } = useAuth();
    const navigate = useNavigate();

    const handleLogoutClick = async () => {
        await handleLogout();
        navigate("/");
    };

    const closeSidebar = () => setIsOpen(false);

    return (
        <>
            <button
                className="mobile-menu-btn"
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </button>

            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeSidebar}
                />
            )}

            <aside className={`dashboard-sidebar ${isOpen ? "open" : ""}`}>

                <div className="sidebar-brand">
                    <div className="brand-icon">C</div>
                    <span>CareerPilot <strong>AI</strong></span>
                </div>

                <div className="sidebar-menu">

                    <p className="sidebar-heading">WORKSPACE</p>

                    <NavLink to="/dashboard" onClick={closeSidebar}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }>
                        <span>▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink to="/interview" onClick={closeSidebar}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }>
                        <span>✧</span>
                        Generate Report
                    </NavLink>

                    <NavLink to="/resume-builder" onClick={closeSidebar}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }>
                        <span>✎</span>
                        Resume Builder
                    </NavLink>

                    <NavLink to="/interview/my-reports" onClick={closeSidebar}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }>
                        <span>▤</span>
                        My Reports
                    </NavLink>

                </div>

                <div className="sidebar-bottom">

                    <div className="sidebar-help">
                        <div className="help-icon">✦</div>
                        <h4>Need help?</h4>
                        <p>We're here to help you grow your career.</p>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={handleLogoutClick}
                    >
                        <span>↪</span>
                        Logout
                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;