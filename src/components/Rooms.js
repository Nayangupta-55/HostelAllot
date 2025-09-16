import React, { useState } from "react";
import { FaEdit, FaTrash, FaDownload, FaUpload, FaSearch } from "react-icons/fa";
import {
  FaHome,
  FaList,
  FaPlus,
  FaMoneyBill,
  FaEnvelope,
  FaSignOutAlt,
  FaBed,
  FaUsers,
  FaRupeeSign,
  FaClipboardList
} from "react-icons/fa";


export default function Rooms() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Amit Sharma",
      room: "101",
      mobile: "9876543210",
      documents: ["aadhaar.pdf", "photo.jpg"],
    },
    {
      id: 2,
      name: "Riya Patel",
      room: "102",
      mobile: "9123456780",
      documents: [],
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (student) => {
    setSelectedStudent({ ...student });
    setShowModal(true);
  };

  const handleSave = () => {
    setStudents((prev) =>
      prev.map((s) => (s.id === selectedStudent.id ? selectedStudent : s))
    );
    setShowModal(false);
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.room.includes(searchQuery)
  );

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
           <aside className="w-64 bg-green-600 text-white flex flex-col justify-between">
             <div>
               <h2 className="text-2xl font-bold p-6">Warden Panel</h2>
               <nav className="space-y-1">
                 {[FaHome, FaList, FaPlus, FaMoneyBill, FaEnvelope].map((Icon, i) => (
                   <div key={i} className="px-6 py-3 hover:bg-green-700 flex items-center gap-3 cursor-pointer">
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
      <div className="flex-1 p-6 bg-white overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-green-700">Students Directory</h2>
          <div className="flex items-center bg-gray-100 rounded-md px-3 py-1">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search by name or room"
              className="bg-transparent outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-green-50 text-green-700">
            <tr>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Room No.</th>
              <th className="text-left p-2">Mobile No.</th>
              <th className="text-left p-2">Documents</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-t hover:bg-green-50">
                <td className="p-2">{student.name}</td>
                <td className="p-2">{student.room}</td>
                <td className="p-2">{student.mobile}</td>
                <td className="p-2 space-y-1">
                  {student.documents.length > 0 ? (
                    student.documents.map((doc, index) => (
                      <div key={index} className="flex items-center space-x-1">
                        <span>{doc}</span>
                        <FaDownload className="text-green-600 cursor-pointer hover:text-green-800" />
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-400 italic">No documents</span>
                  )}
                </td>
                <td className="p-2 space-x-2">
                  <button
                    className="text-yellow-500 hover:text-yellow-700"
                    onClick={() => handleEdit(student)}
                  >
                    <FaEdit />
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
              <h3 className="text-xl font-semibold text-green-700 mb-4">Edit Student</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Name"
                  value={selectedStudent.name}
                  onChange={(e) =>
                    setSelectedStudent({ ...selectedStudent, name: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                />
                <input
                  type="text"
                  placeholder="Room Number"
                  value={selectedStudent.room}
                  onChange={(e) =>
                    setSelectedStudent({ ...selectedStudent, room: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                />
                <input
                  type="text"
                  placeholder="Mobile Number"
                  value={selectedStudent.mobile}
                  onChange={(e) =>
                    setSelectedStudent({ ...selectedStudent, mobile: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="flex justify-end space-x-3 mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

