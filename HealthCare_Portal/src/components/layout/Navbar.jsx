import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, HeartHandshake, MessageSquare, LogOut, Calendar } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Add logout logic here (e.g., clear tokens)
        console.log('Logging out...');
        navigate('/login');
    };

    return (
        <nav className={styles.navbar}>
            <NavLink to="/" className={styles.logo}>
                HealthPortal
            </NavLink>
            <div className={styles.navLinks}>
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>
                <NavLink
                    to="/profile"
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                    <User size={20} />
                    My Profile
                </NavLink>
                <NavLink
                    to="/wellness-council"
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                    <HeartHandshake size={20} />
                    Wellness Council
                </NavLink>
                <NavLink
                    to="/messages"
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                    <MessageSquare size={20} />
                    Messages
                </NavLink>
                <NavLink
                    to="/book-appointment"
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                    <Calendar size={20} />
                    Appointment
                </NavLink>
                <button onClick={handleLogout} className={`${styles.link} ${styles.logoutBtn}`}>
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
