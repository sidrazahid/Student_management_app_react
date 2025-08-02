import { useState, useEffect } from "react";

const StudentForm = ({ onSubmit, editingStudent }) => {
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setStudentClass(editingStudent.class);
      setAge(editingStudent.age);
    } else {
      setName("");
      setStudentClass("");
      setAge("");
    }
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !studentClass || !age) return alert("All fields required");

    const student = {
      id: editingStudent ? editingStudent.id : null,
      name,
      class: studentClass,
      age,
    };
    onSubmit(student);
    setName("");
    setStudentClass("");
    setAge("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Name"
        className="w-full p-2 border rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Class"
        className="w-full p-2 border rounded"
        value={studentClass}
        onChange={(e) => setStudentClass(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        className="w-full p-2 border rounded"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button className="bg-purple-600 text-white px-4 py-2 rounded">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;
