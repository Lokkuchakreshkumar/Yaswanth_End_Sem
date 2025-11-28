import React from 'react';
import { useStudentContext } from '../context/StudentContext';

const StudentList = () => {
    const { students } = useStudentContext();

    return (
        <div className="page-container">
            <h2>Student List</h2>
            <div className="table-container">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Grade</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>#{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.grade}</td>
                                <td>{student.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
