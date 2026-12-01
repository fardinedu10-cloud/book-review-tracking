import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
        <div className="max-w-md mx-auto bg-panel border border-sand rounded p-6">
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <ErrorMessage message={error} />

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-ink border border-sand rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-ink border border-sand rounded px-3 py-2"
                    />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-night border border-sand rounded py-2 hover:bg-sand"
                >
                    {submitting ? "Logging in..." : "Login"}
                </button>
            </form>

            <p className="mt-4 text-gray-400">
                No account? <Link to="/register" className="underline">Register</Link>
            </p>
        </div>
    );
}

export default Login;