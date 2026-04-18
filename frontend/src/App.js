import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const addStudent = async () => {
    try {
      const response = await fetch('http://localhost:5000/student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStudent),
      });
      if (response.ok) {
        setNewStudent({ id: '', name: '', course: '' });
        fetchStudents();
      }
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const updateStudent = async () => {
    try {
      const response = await fetch(`http://localhost:5000/student/${editingStudent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingStudent),
      });
      if (response.ok) {
        setEditingStudent(null);
        fetchStudents();
      }
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/student/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchStudents();
      }
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="App">
      <h1>Student Management</h1>
      
      <div className="form">
        <h2>Add New Student</h2>
        <input
          type="number"
          placeholder="ID"
          value={newStudent.id}
          onChange={(e) => setNewStudent({ ...newStudent, id: e.target.value })}
        />
        <input
          type="text"
          placeholder="Name"
          value={newStudent.name}
          onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Course"
          value={newStudent.course}
          onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {editingStudent && (
        <div className="form">
          <h2>Edit Student</h2>
          <input
            type="text"
            placeholder="Name"
            value={editingStudent.name}
            onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Course"
            value={editingStudent.course}
            onChange={(e) => setEditingStudent({ ...editingStudent, course: e.target.value })}
          />
          <button onClick={updateStudent}>Update Student</button>
          <button onClick={() => setEditingStudent(null)}>Cancel</button>
        </div>
      )}

      <div className="students">
        <h2>All Students</h2>
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              <span>{student.id} - {student.name} - {student.course}</span>
              <button onClick={() => setEditingStudent(student)}>Edit</button>
              <button onClick={() => deleteStudent(student.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;