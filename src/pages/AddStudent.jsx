import React, { useState } from 'react';
import { useStudentContext } from '../context/StudentContext';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
    const { addStudent } = useStudentContext();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        grade: '',
        email: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addStudent(formData);
        navigate('/students');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="page-container">
            <h2>Add New Student</h2>
            <form className="add-student-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter student name"
                    />
                </div>

                <div className="form-group">
                    <label>Grade/Class</label>
                    <input
                        type="text"
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 10th Grade"
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="student@example.com"
                    />
                </div>

                <button type="submit" className="submit-btn">Add Student</button>
            </form>
        </div>
    );
};

export default AddStudent;
