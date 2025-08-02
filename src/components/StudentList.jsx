const StudentList = ({ students, onEdit, onDelete }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-purple-700">Student List</h2>

      {students.length === 0 ? (
        <p className="text-gray-600">No students added yet.</p>
      ) : (
        students.map((student) => (
          <div
            key={student.id}
            className="bg-white p-4 mb-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <p><span className="font-semibold">Name:</span> {student.name}</p>
              <p><span className="font-semibold">Class:</span> {student.class}</p>
              <p><span className="font-semibold">Age:</span> {student.age}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => onEdit(student)}
                className="px-4 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(student.id)}
                className="px-4 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default StudentList;
