import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { getStudents, addStudent, updateStudent, deleteStudent } from './components/studentApi';
import './App.css';

function App() {
  const [students, setStudents]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [editStudent, setEditStudent] = useState(null);
  const [message, setMessage]         = useState({ text: '', type: '' });

  // Fetch all students on mount
  const fetchStudents = () => {
    setLoading(true);
    getStudents()
      .then((res) => { setStudents(res.data); setLoading(false); })
      .catch(() => { setLoading(false); showMessage('Failed to fetch students.', 'error'); });
  };

  useEffect(() => { fetchStudents(); }, []);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Add or Update
  const handleSubmit = (formData) => {
    if (editStudent) {
      updateStudent(editStudent.id, formData)
        .then(() => { fetchStudents(); setEditStudent(null); showMessage('Student updated successfully! ✅'); })
        .catch(() => showMessage('Failed to update student.', 'error'));
    } else {
      addStudent(formData)
        .then(() => { fetchStudents(); showMessage('Student added successfully! ✅'); })
        .catch(() => showMessage('Failed to add student. Email may already exist.', 'error'));
    }
  };

  // Delete
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    deleteStudent(id)
      .then(() => { fetchStudents(); showMessage('Student deleted successfully! ✅'); })
      .catch(() => showMessage('Failed to delete student.', 'error'));
  };

  return (
    <div className="app">
      {/* Header */}
      <div className="app-header">
        <h1>🎓 Student Management System</h1>
        <p>Department of CSE, CS&IT, AI&DS — SKILL-12</p>
        <p className="subtitle">Full-Stack CRUD using React + Spring Boot</p>
      </div>

      <div className="app-body">
        {/* Toast Message */}
        {message.text && (
          <div className={`toast ${message.type}`}>{message.text}</div>
        )}

        {/* Form: Add / Update */}
        <StudentForm
          onSubmit={handleSubmit}
          editStudent={editStudent}
          onCancelEdit={() => setEditStudent(null)}
        />

        {/* Student Table */}
        <StudentList
          students={students}
          loading={loading}
          onDelete={handleDelete}
          onEdit={setEditStudent}
        />
      </div>
    </div>
  );
}

export default App;
