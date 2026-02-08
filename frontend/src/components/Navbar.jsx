import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Menu, X, LogIn, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { isAuthenticated, logout } = useAuth();

    const toggleMenu = () => setIsOpen(!isOpen);

    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    const handleLogout = () => {
        logout();
        setIsOpen(false);
    };

    return (
        <nav className="navbar glass">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <GraduationCap size={32} className="logo-icon" />
                    <span>EduManage</span>
                </Link>

                <div className={`nav-links ${isOpen ? "open" : ""}`}>
                    <Link to="/" className={`nav-link ${isActive("/")}`} onClick={() => setIsOpen(false)}>
                        Home
                    </Link>
                    <Link to="/about" className={`nav-link ${isActive("/about")}`} onClick={() => setIsOpen(false)}>
                        About
                    </Link>
                    <Link to="/contact" className={`nav-link ${isActive("/contact")}`} onClick={() => setIsOpen(false)}>
                        Contact
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className={`nav-link ${isActive("/dashboard")}`} onClick={() => setIsOpen(false)}>
                                Dashboard
                            </Link>
                            <button onClick={handleLogout} className="nav-cta logout-btn">
                                <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="nav-cta">
                            <LogIn size={16} style={{ marginRight: '0.5rem' }} /> Admin Login
                        </Link>
                    )}
                </div>

                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
