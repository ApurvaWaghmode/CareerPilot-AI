import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/use.Auth";
import { useState } from "react";

const Register = () => {
    const navigate = useNavigate();

    const {
        handleRegister,
        loading,
        authError,
        setAuthError
    } = useAuth();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = await handleRegister({
            username,
            email,
            password,
        });

        if (success) {
            navigate("/dashboard");
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-card">

                <Link to="/" className="auth-brand">
                    <div className="auth-brand-icon">C</div>
                    <span>
                        CareerPilot <strong>AI</strong>
                    </span>
                </Link>

                <div className="auth-heading">
                    <span>START YOUR JOURNEY</span>
                    <h1>Create your account</h1>
                    <p>Build your skills and prepare for your dream career.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>

                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setAuthError("");
                            }}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setAuthError("");
                            }}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setAuthError("");
                            }}
                            required
                        />
                    </div>

                    {authError && (
                        <div className="auth-error">
                            {authError}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account →"}
                    </button>

                </form>

                <div className="auth-divider">
                    <span>OR</span>
                </div>

                <p className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

                <Link to="/" className="auth-back">
                    ← Back to Home
                </Link>

            </div>
        </main>
    );
};

export default Register;