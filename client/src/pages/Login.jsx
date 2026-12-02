import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { loginUser, getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setSubmitting(true);
            const data = await loginUser({ email, password });
            login(data.token, data.user);

            // Admin goes to admin dashboard, normal user to their tracker
            if (data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-enter max-w-4xl mx-auto card overflow-hidden grid md:grid-cols-2">
            <Helmet>
                <title>Login | BRT</title>
                <meta name="description" content="Login to write reviews and manage your reading tracker." />
            </Helmet>

            {/* Brand panel */}
            <div className="hidden md:flex relative flex-col justify-between gradient-panel p-10 overflow-hidden">
                <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-mist/20 blur-3xl animate-float" />
                <div className="relative">
                    <p className="text-4xl">📚</p>
                    <h2 className="font-display text-4xl font-bold text-white mt-6 leading-tight">Welcome back, reader.</h2>
                    <p className="mt-4 text-snow/80">Pick up right where you left off.</p>
                </div>
                <ul className="relative space-y-3 text-snow/90">
                    <li>⭐ Rate and review your books</li>
                    <li>📖 Track what you are reading</li>
                    <li>🔖 Save books for later</li>
                </ul>
            </div>

            {/* Form */}
            <div className="p-8 md:p-10">
                <h1 className="font-display text-3xl font-bold text-white">Login</h1>
                <p className="text-snow/60 mt-1 mb-6">Enter your details to continue.</p>
                <ErrorMessage message={error} />

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input"
                        />
                    </div>
                    <button type="submit" disabled={submitting} className="btn btn-primary w-full">
                        {submitting ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="mt-6 text-sm text-snow/60">
                    No account?{" "}
                    <Link to="/register" className="text-mist underline underline-offset-4 hover:text-white">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;