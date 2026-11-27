
import { useState } from "react";
import "./App.css";

function App() {
  const [students] = useState([
    { id: 1, name: "Aman Sharma", email: "aman@gmail.com", marks: 85, status: "Active" },
    { id: 2, name: "Priya Singh", email: "priya@gmail.com", marks: 92, status: "Active" },
    { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", marks: 65, status: "Inactive" },
    { id: 4, name: "Simran Kaur", email: "simran@gmail.com", marks: 78, status: "Active" },
    { id: 5, name: "Neha Gupta", email: "neha@gmail.com", marks: 55, status: "Inactive" }
  ]);

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const active = students.filter(s => s.status === "Active").length;
  const inactive = students.filter(s => s.status === "Inactive").length;

  return (
    <div className="container">

      <h1>Student Directory</h1>
      <p>Manage Student Information</p>

      <div className="dashboard">
        <div className="card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="card">
          <h3>Active Students</h3>
          <h2>{active}</h2>
        </div>

        <div className="card">
          <h3>Inactive Students</h3>
          <h2>{inactive}</h2>
        </div>
      </div>

      <h2>Student Records</h2>

      <input
        type="text"
        placeholder="Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.marks}</td>
              <td>{student.status}</td>
            </tr>
          ))}

          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="4">No students found</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default App;
