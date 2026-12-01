import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const linkClass = "hover:text-white text-gray-300";

    return (
        <nav className="bg-panel border-b border-sand">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <Link to="/" className="text-xl font-bold text-white">📚 Book Review Tracker</Link>

                <div className="flex flex-wrap items-center gap-5">
                    <Link to="/" className={linkClass}>Home</Link>
                    <Link to="/books" className={linkClass}>Books</Link>

                    {/* Visitor */}
                    {!user && (
                        <>
                            <Link to="/login" className={linkClass}>Login</Link>
                            <Link to="/register" className={linkClass}>Register</Link>
                        </>
                    )}

                    {/* Normal user (My Tracker and Dashboard are the same page) */}
                    {user && !isAdmin && (
                        <Link to="/dashboard" className={linkClass}>My Tracker</Link>
                    )}

                    {/* Admin */}
                    {isAdmin && (
                        <Link to="/admin" className={linkClass}>Admin Dashboard</Link>
                    )}

                    {user && (
                        <button onClick={handleLogout} className="bg-night border border-sand px-3 py-1 rounded hover:bg-sand">
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;