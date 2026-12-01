import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

    const inputClass = "w-full bg-ink border border-sand rounded px-3 py-2";

    return (
        <div className="max-w-md mx-auto bg-panel border border-sand rounded p-6">
            <h1 className="text-2xl font-bold mb-4">Register</h1>
            <ErrorMessage message={error} />

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Confirm Password</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-night border border-sand rounded py-2 hover:bg-sand"
                >
                    {submitting ? "Creating account..." : "Register"}
                </button>
            </form>

            <p className="mt-4 text-gray-400">
                Already have an account? <Link to="/login" className="underline">Login</Link>
            </p>
        </div>
    );
}

export default Register;