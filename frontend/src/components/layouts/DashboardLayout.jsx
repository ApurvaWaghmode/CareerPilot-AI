import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const DashboardLayout = ({ children, title, description }) => {
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Topbar title={title} description={description} />

                <div className="dashboard-content">
                    {children}
                </div>
            </main>

            <style>{`
                .dashboard-layout {
                    min-height: 100vh;
                    background: #242124;
                }

                .dashboard-main {
                    margin-left: 255px;
                    min-height: 100vh;
                    background: #242124;
                    display: block;
                }

                .dashboard-content {
                    padding: 30px;
                }

                @media (max-width: 768px) {
                    .dashboard-main {
                        margin-left: 0;
                    }

                    .dashboard-content {
                        padding: 20px;
                    }
                }
            `}</style>
        </div>
    );
};

export default DashboardLayout;