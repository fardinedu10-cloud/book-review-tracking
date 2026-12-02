import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
        navigate("/");
    };

    // NavLink gives us "isActive" so the current page link is highlighted
    const navClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

    // The same links are used on desktop and mobile
    const navLinks = (
        <>
            <NavLink to="/" end className={navClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to="/books" className={navClass} onClick={closeMenu}>Books</NavLink>

            {/* Visitor */}
            {!user && (
                <>
                    <NavLink to="/login" className={navClass} onClick={closeMenu}>Login</NavLink>
                    <NavLink to="/register" className={navClass} onClick={closeMenu}>Register</NavLink>
                </>
            )}

            {/* Normal user */}
            {user && !isAdmin && (
                <NavLink to="/dashboard" className={navClass} onClick={closeMenu}>My Tracker</NavLink>
            )}

            {/* Admin */}
            {isAdmin && (
                <NavLink to="/admin" className={navClass} onClick={closeMenu}>Admin Dashboard</NavLink>
            )}
        </>
    );

    return (
        <header className="sticky top-0 z-50 border-b border-mist/10 bg-abyss/70 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 group">
                    <span className="w-9 h-9 rounded-xl gradient-brand grid place-items-center shadow-lg shadow-ocean/40 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#071B2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                        </svg>
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight text-white">
                        Book<span className="text-mist">Tracker</span>
                    </span>
                </Link>

                {/* Desktop menu */}
                <nav className="hidden md:flex items-center gap-7">{navLinks}</nav>

                <div className="hidden md:flex items-center gap-3">
                    {user && (
                        <>
                            <div className="flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full gradient-brand grid place-items-center text-sm font-bold text-abyss">
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                                <span className="text-sm text-snow/80">{user.name}</span>
                                {isAdmin && <span className="badge">Admin</span>}
                            </div>
                            <button onClick={handleLogout} className="btn btn-ghost btn-sm">Logout</button>
                        </>
                    )}
                </div>

                {/* Mobile menu button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden w-10 h-10 grid place-items-center rounded-lg border border-mist/20 text-mist hover:bg-ocean/20 transition-colors"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div className="md:hidden border-t border-mist/10 bg-abyss/95 px-4 py-5 flex flex-col gap-4">
                    {navLinks}
                    {user && (
                        <button onClick={handleLogout} className="btn btn-ghost btn-sm self-start">Logout</button>
                    )}
                </div>
            )}
        </header>
    );
}

export default Navbar;