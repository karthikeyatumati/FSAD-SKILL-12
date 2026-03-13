import React from 'react';

function StudentList({ students, onDelete, onEdit, loading }) {
  if (loading) return <div className="spinner">⏳ Loading students...</div>;

  return (
    <div className="list-card">
      <h2>
        📋 Student Records
        <span className="badge">{students.length}</span>
      </h2>

      {students.length === 0 ? (
        <div className="empty-msg">No students found. Add one above!</div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td><span className="course-pill">{s.course}</span></td>
                <td>
                  <button className="btn-edit"   onClick={() => onEdit(s)}>✏️ Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(s.id)}>🗑 Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
