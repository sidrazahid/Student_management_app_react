import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";


const App = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [modalMessage, setModalMessage] = useState("");

  const showModal = (message) => {
    setModalMessage(message);
    setTimeout(() => setModalMessage(""), 2000);
  };

  const handleAddOrUpdate = (student) => {
    if (student.id !== null) {
      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? student : s))
      );
      showModal("Student updated successfully!");
    } else {
      const newStudent = { ...student, id: Date.now() };
      setStudents((prev) => [...prev, newStudent]);
      showModal("Student added successfully!");
    }
    setEditingStudent(null);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    showModal("Student deleted successfully!");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-purple-100 rounded shadow">
      <h1 className="text-3xl font-bold text-purple-700 text-center mb-6">Student Management App</h1>

      <StudentForm onSubmit={handleAddOrUpdate} editingStudent={editingStudent} />

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {modalMessage && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-6 py-2 rounded shadow-lg z-50 transition">
          {modalMessage}
        </div>
      )}
    </div>
  );
};

export default App;
