import { useAuth } from "../../features/auth/hooks/use.Auth";
import "./Topbar.scss";

const Topbar = ({ title, description }) => {
    const { user } = useAuth();

    const username = user?.username || "User";

    return (
        <header className="dashboard-topbar">

            <div className="topbar-title">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>

            <div className="topbar-user">

                <div className="topbar-avatar">
                    {username.charAt(0).toUpperCase()}
                </div>

                <div className="topbar-user-info">
                    <h4>{username}</h4>
                    <p>Personal Account</p>
                </div>

            </div>

        </header>
    );
};

export default Topbar;