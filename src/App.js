import { useEffect, useState } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [editId, setEditId] = useState(null);

  // Load data once (useEffect)
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));
    if (data) {
      setStudents(data);
    }
  }, []);

  // Save data whenever students change (useEffect)
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // ADD or UPDATE student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId === null) {
      // ADD
      setStudents([
        ...students,
        { id: Date.now(), name, roll },
      ]);
    } else {
      // UPDATE
      setStudents(
        students.map((stu) =>
          stu.id === editId ? { ...stu, name, roll } : stu
        )
      );
      setEditId(null);
    }

    setName("");
    setRoll("");
  };

  // DELETE student
  const handleDelete = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  // EDIT student
  const handleEdit = (student) => {
    setName(student.name);
    setRoll(student.roll);
    setEditId(student.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>STUDENT TO-DO APP</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Roll No"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          required
        />

        <button type="submit">
          {editId === null ? "Add Student" : "Update Student"}
        </button>
      </form>

      <hr />

      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="3">No Students Found</td>
            </tr>
          ) : (
            students.map((stu) => (
              <tr key={stu.id}>
                <td>{stu.name}</td>
                <td>{stu.roll}</td>
                <td>
                  <button onClick={() => handleEdit(stu)}>Edit</button>
                  <button onClick={() => handleDelete(stu.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}


