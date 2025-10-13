import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
  FaClipboardList,
  FaUserCircle,
} from "react-icons/fa";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function WardenDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [warden, setWarden] = useState(null);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);

  // ✅ Fetch warden info and profile
  useEffect(() => {
    if (!id) return;

    Promise.all([
      fetch(`http://localhost:5000/api/users/${id}`).then((res) => res.json()),
      fetch(`http://localhost:5000/api/userdetails/${id}`).then((res) => res.json()),
    ])
      .then(([userData, profileData]) => {
        if (userData.success) setWarden(userData.user);
        if (profileData.success) setProfile(profileData.details);
      })
      .catch((err) => console.error("Error fetching warden/profile:", err))
      .finally(() => setLoading(false));
  }, [id]);

  // ✅ Fetch all bookings
  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setBookings(data.bookings);
      })
      .catch((err) => console.error("Error fetching bookings:", err));
  }, []);

  // ✅ Update booking status
  const updateStatus = async (bookingId, status) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b._id === bookingId ? { ...b, status } : b))
        );
      }
    } catch (err) {
      console.error("Error updating booking:", err);
    }
  };

  // ✅ Rent Collection Pie Data
  const pieData = {
    labels: ["Paid", "Unpaid"],
    datasets: [
      {
        data: [80, 20],
        backgroundColor: ["#16a34a", "#d1fae5"],
        hoverOffset: 4,
      },
    ],
  };

  // 🧭 Sidebar menu
  const menuItems = [
    { label: "Dashboard", icon: FaHome },
    { label: "Rooms", icon: FaList },
    { label: "Add PG", icon: FaPlus },
    { label: "Applications", icon: FaMoneyBill },
    { label: "Messages", icon: FaEnvelope },
    { label: "Profile", icon: FaUserCircle },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-600 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold p-6">
            {warden ? `Hi, ${warden.name}` : "Warden Panel"}
          </h2>
          <nav className="space-y-1">
            {menuItems.map((item, i) => (
              <div
                key={i}
                className={`px-6 py-3 flex items-center gap-3 cursor-pointer hover:bg-green-700 ${
                  activeSection === item.label ? "bg-green-700" : ""
                }`}
                onClick={() => {
                  if (item.label === "Profile") {
                    navigate(`/profile/${id}`);
                  } else {
                    setActiveSection(item.label);
                  }
                }}
              >
                <item.icon />
                {item.label}
              </div>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div
          className="px-6 py-4 border-t border-green-500 hover:bg-green-700 cursor-pointer flex items-center gap-3"
          onClick={() => {
            localStorage.removeItem("warden");
            navigate("/login/warden");
          }}
        >
          <FaSignOutAlt />
          Logout
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
        {/* ✅ Dashboard Section */}
        {activeSection === "Dashboard" && (
          <>
            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {[
                { title: "Total Rooms", value: 45, icon: <FaBed /> },
                { title: "Occupied Rooms", value: 38, icon: <FaUsers /> },
                {
                  title: "Revenue (This Month)",
                  value: "₹1.25 L",
                  icon: <FaRupeeSign />,
                },
                { title: "Total Bookings", value: 112, icon: <FaClipboardList /> },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-green-50 p-4 rounded-lg shadow flex justify-between items-center"
                >
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>
                    <h2 className="text-2xl font-bold text-green-700">
                      {item.value}
                    </h2>
                  </div>
                  <div className="text-3xl text-green-600">{item.icon}</div>
                </div>
              ))}
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* ✅ Recent Bookings */}
              <div className="bg-white border rounded-lg p-4 shadow">
                <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
                <table className="w-full text-sm">
                  <thead className="text-green-700 border-b">
                    <tr>
                      <th className="text-left pb-2">Name</th>
                      <th className="text-left">Phone</th>
                      <th className="text-left">Date</th>
                      <th className="text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.length > 0 ? (
                      bookings
                        .slice(-5)
                        .reverse()
                        .map((b, i) => (
                          <tr key={i} className="border-t">
                            <td className="py-2">{b.name}</td>
                            <td>{b.phone}</td>
                            <td>{new Date(b.createdAt).toLocaleDateString()}</td>
                            <td>
                              <select
                                value={b.status}
                                onChange={(e) =>
                                  updateStatus(b._id, e.target.value)
                                }
                                className="border rounded px-2 py-1"
                              >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                          </tr>
                        ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="text-center py-3 text-gray-500"
                        >
                          No bookings yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Rent Collection Pie Chart */}
              <div className="bg-white border rounded-lg p-4 shadow">
                <h2 className="text-lg font-semibold mb-4">Rent Collection</h2>
                <Pie data={pieData} />
              </div>
            </div>

            {/* Third Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
              {/* PG Summary */}
              <div className="bg-white border rounded-lg p-4 shadow">
                <h2 className="text-lg font-semibold mb-4">PG+ Summary</h2>
                <div className="space-y-4">
                  {["Green Residency", "Elite Stays", "Sunshine Villa"].map(
                    (name, idx) => (
                      <div key={idx} className="border rounded-lg p-3">
                        <div className="flex justify-between">
                          <h3 className="font-bold text-green-700">{name}</h3>
                          <p className="text-gray-500">AUG{idx + 1}</p>
                        </div>
                        <div className="flex justify-between text-sm mt-2">
                          <p>Total Rooms: {14 + idx * 6}</p>
                          <p>Occupied: {12 + idx * 4}</p>
                          <p>Rent: ₹{8000 + idx * 1500}</p>
                        </div>
                        <button className="mt-2 text-sm text-green-600 hover:underline">
                          View Details
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Complaints */}
              <div className="bg-white border rounded-lg p-4 shadow">
                <h2 className="text-lg font-semibold mb-4">Complaints</h2>
                <table className="w-full text-sm">
                  <thead className="text-green-700 border-b">
                    <tr>
                      <th className="text-left pb-2">Student</th>
                      <th className="text-left">Issue</th>
                      <th className="text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="py-2">Rohit Mehta</td>
                      <td>Plumbing</td>
                      <td>
                        <span className="text-green-600">Open</span>
                      </td>
                    </tr>
                    <tr className="border-t">
                      <td className="py-2">Sneha Sharma</td>
                      <td>AC</td>
                      <td>
                        <span className="text-gray-500">Resolved</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Notice Board */}
              <div className="bg-white border rounded-lg p-4 shadow">
                <h2 className="text-lg font-semibold mb-4">Notice Board</h2>
                <ul className="space-y-3 text-sm">
                  <li>
                    <p className="font-medium text-green-700">
                      Internet maintenance
                    </p>
                    <p className="text-gray-500">Aug 15, 2025</p>
                  </li>
                  <li>
                    <p className="font-medium text-green-700">
                      Fire drill on Sunday
                    </p>
                    <p className="text-gray-500">Aug 10, 2025</p>
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
