import React, { useState, useEffect } from 'react';

function StudentForm({ onSubmit, editStudent, onCancelEdit }) {
  const [form, setForm] = useState({ name: '', email: '', course: '' });

  useEffect(() => {
    if (editStudent) {
      setForm({ name: editStudent.name, email: editStudent.email, course: editStudent.course });
    } else {
      setForm({ name: '', email: '', course: '' });
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.course) {
      alert('All fields are required!');
      return;
    }
    onSubmit(form);
    setForm({ name: '', email: '', course: '' });
  };

  return (
    <div className="form-card">
      <h2>{editStudent ? '✏️ Update Student' : '➕ Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text" name="name"
              placeholder="Enter student name"
              value={form.name} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email" name="email"
              placeholder="Enter email"
              value={form.email} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Course</label>
            <input
              type="text" name="course"
              placeholder="Enter course"
              value={form.course} onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className={editStudent ? 'btn-update' : 'btn-add'}>
            {editStudent ? '💾 Update Student' : '➕ Add Student'}
          </button>
          {editStudent && (
            <button type="button" className="btn-cancel" onClick={onCancelEdit}>
              ✕ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
