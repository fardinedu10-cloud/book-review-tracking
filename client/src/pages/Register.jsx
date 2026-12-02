import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { registerUser, getErrorMessage } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Basic frontend validation
        if (!name || !email || !password || !confirmPassword) {
            setError("All fields are required");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setSubmitting(true);
            await registerUser({ name, email, password });
            navigate("/login");
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-enter max-w-4xl mx-auto card overflow-hidden grid md:grid-cols-2">
            <Helmet>
                <title>Register | BRT</title>
                <meta name="description" content="Create a free account to review books and track your reading." />
            </Helmet>

            {/* Brand panel */}
            <div className="hidden md:flex relative flex-col justify-between gradient-panel p-10 overflow-hidden">
                <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-mist/20 blur-3xl animate-float" />
                <div className="relative">
                    <p className="text-4xl">✨</p>
                    <h2 className="font-display text-4xl font-bold text-white mt-6 leading-tight">Start your reading journey.</h2>
                    <p className="mt-4 text-snow/80">Create a free account in less than a minute.</p>
                </div>
                <ul className="relative space-y-3 text-snow/90">
                    <li>⭐ Share honest reviews</li>
                    <li>📖 Build your reading tracker</li>
                    <li>🔎 Discover new favourites</li>
                </ul>
            </div>

            {/* Form */}
            <div className="p-8 md:p-10">
                <h1 className="font-display text-3xl font-bold text-white">Register</h1>
                <p className="text-snow/60 mt-1 mb-6">Create your account.</p>
                <ErrorMessage message={error} />

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Name</label>
                        <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="input" />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} className="input" />
                    </div>
                    <div>
                        <label className="label">Confirm Password</label>
                        <input type="password" placeholder="Repeat password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input" />
                    </div>
                    <button type="submit" disabled={submitting} className="btn btn-primary w-full">
                        {submitting ? "Creating account..." : "Register"}
                    </button>
                </form>

                <p className="mt-6 text-sm text-snow/60">
                    Already have an account?{" "}
                    <Link to="/login" className="text-mist underline underline-offset-4 hover:text-white">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;