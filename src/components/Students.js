import React, { useState } from "react";
import {
  FaHome,
  FaList,
  FaPlus,
  FaMoneyBill,
  FaEnvelope,
  FaSignOutAlt,
  FaEdit,
  FaTrash,
  FaDownload,
  FaSearch
} from "react-icons/fa";

export default function Students() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ravi Kumar",
      email: "ravi@example.com",
      course: "B.Tech CSE",
      mob: "9876543210",
      documents: ["Aadhar Card", "10th Marksheet"],
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@example.com",
      course: "B.Sc Physics",
      mob: "9876501234",
      documents: ["Aadhar Card"],
    },
  ]);

  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const handleEdit = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setEditingStudent(null);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.mob.includes(searchTerm)
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-600 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold p-6">Warden Panel</h2>
          <nav className="space-y-1">
            {[FaHome, FaList, FaPlus, FaMoneyBill, FaEnvelope].map((Icon, i) => (
              <div
                key={i}
                className="px-6 py-3 hover:bg-green-700 flex items-center gap-3 cursor-pointer"
              >
                <Icon />
                {["Dashboard", "My Listings", "Add PG", "Applications", "Messages"][i]}
              </div>
            ))}
          </nav>
        </div>
        <div className="px-6 py-4 border-t border-green-500 hover:bg-green-700 cursor-pointer flex items-center gap-3">
          <FaSignOutAlt />
          Logout
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-white font-sans text-gray-800">
        {/* Search Bar */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-green-700">Students Directory</h2>
          <div className="relative w-72">
            <input
              type="text"
              placeholder="Search by name or mobile..."
              className="border px-4 py-2 w-full rounded pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Students Table */}
        <div className="overflow-x-auto border rounded-lg shadow">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-green-50 text-green-700">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Course</th>
                <th className="text-left p-3">Mobile</th>
                <th className="text-left p-3">Documents</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-t hover:bg-green-50">
                  <td className="p-3">{student.name}</td>
                  <td className="p-3">{student.email}</td>
                  <td className="p-3">{student.course}</td>
                  <td className="p-3">{student.mob}</td>
                  <td className="p-3 space-x-2">
                    {student.documents.map((doc, idx) => (
                      <button
                        key={idx}
                        className="text-green-600 hover:text-green-800 text-xs flex items-center gap-1"
                      >
                        <FaDownload />
                        {doc}
                      </button>
                    ))}
                  </td>
                  <td className="p-3 space-x-3">
                    <button
                      className="text-green-600 hover:text-green-800"
                      onClick={() => setEditingStudent(student)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Edit Modal */}
        {editingStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Edit Student</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleEdit(editingStudent);
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border p-2 rounded"
                  value={editingStudent.name}
                  onChange={(e) =>
                    setEditingStudent({ ...editingStudent, name: e.target.value })
                  }
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border p-2 rounded"
                  value={editingStudent.email}
                  onChange={(e) =>
                    setEditingStudent({ ...editingStudent, email: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Course"
                  className="w-full border p-2 rounded"
                  value={editingStudent.course}
                  onChange={(e) =>
                    setEditingStudent({ ...editingStudent, course: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Mobile"
                  className="w-full border p-2 rounded"
                  value={editingStudent.mob}
                  onChange={(e) =>
                    setEditingStudent({ ...editingStudent, mob: e.target.value })
                  }
                />
                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => setEditingStudent(null)}
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
