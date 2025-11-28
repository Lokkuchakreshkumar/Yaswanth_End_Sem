import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Users, UserPlus } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <GraduationCap size={28} />
                <h1>Student Portal</h1>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to="/">
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                </li>
                <li>
                    <Link to="/students">
                        <Users size={18} /> Students
                    </Link>
                </li>
                <li>
                    <Link to="/add">
                        <UserPlus size={18} /> Add Student
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
