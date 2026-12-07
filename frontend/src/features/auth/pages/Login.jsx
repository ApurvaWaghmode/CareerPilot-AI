import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/use.Auth";
import { useState } from "react";

function Login() {
    const {
        loading,
        handleLogin,
        authError,
        setAuthError
    } = useAuth();

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = await handleLogin({ email, password });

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
                    <span>WELCOME BACK</span>
                    <h1>Login to your account</h1>
                    <p>Continue your journey towards career success.</p>
                </div>

                <form onSubmit={handleSubmit}>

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
                            placeholder="Enter your password"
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
                        {loading ? "Logging in..." : "Login to Account →"}
                    </button>

                </form>

                <div className="auth-divider">
                    <span>OR</span>
                </div>

                <p className="auth-footer">
                    Don't have an account?
                    <Link to="/register"> Create Account</Link>
                </p>

                <Link to="/" className="auth-back">
                    ← Back to Home
                </Link>

            </div>
        </main>
    );
}

export default Login;