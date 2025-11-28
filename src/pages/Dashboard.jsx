import React from 'react';
import { useStudentContext } from '../context/StudentContext';

const Dashboard = () => {
    const { students } = useStudentContext();

    return (
        <div className="page-container">
            <h2>Dashboard</h2>
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Students</h3>
                    <p className="stat-number">{students.length}</p>
                </div>
                <div className="stat-card">
                    <h3>Classes</h3>
                    <p className="stat-number">3</p>
                </div>
                <div className="stat-card">
                    <h3>Teachers</h3>
                    <p className="stat-number">5</p>
                </div>
            </div>

            <div className="welcome-section">
                <h3>Welcome to the Student Management Portal</h3>
                <p>Manage your students efficiently and easily.</p>
            </div>
        </div>
    );
};

export default Dashboard;
