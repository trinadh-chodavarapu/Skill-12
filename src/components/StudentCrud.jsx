import { useEffect, useState } from "react";
import axios from "axios";

function StudentCrud() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const API = "http://localhost:8080/students";

  // Get all students
  const getStudents = () => {
    axios.get(API).then(res => setStudents(res.data));
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add student
  const addStudent = () => {
    axios.post(API, form).then(() => {
      getStudents();
      setForm({ name: "", email: "", course: "" });
    });
  };

  // Delete student
  const deleteStudent = (id) => {
    axios.delete(`${API}/${id}`).then(() => getStudents());
  };

  return (
    <div>
      <h2>Student CRUD</h2>

      {/* Form */}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />
      <button onClick={addStudent}>Add</button>

      {/* List */}
      {students.map((s) => (
        <div key={s.id}>
          <p>{s.name} | {s.email} | {s.course}</p>
          <button onClick={() => deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentCrud;