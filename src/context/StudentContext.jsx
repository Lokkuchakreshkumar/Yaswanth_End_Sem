import React, { createContext, useState, useContext } from 'react';

const StudentContext = createContext();

export const useStudentContext = () => useContext(StudentContext);

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', grade: '10th', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', grade: '11th', email: 'jane@example.com' },
    { id: 3, name: 'Sam Wilson', grade: '9th', email: 'sam@example.com' },
  ]);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
};
