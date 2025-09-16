// src/pages/ProfilePage.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { User, Mail, Phone, Home, Calendar, Venus } from "lucide-react";

export default function ProfilePage() {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    dob: "",
    currentPassword: "",
    newPassword: "",
  });

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save Profile + Password
  const handleSave = () => {
    const updateProfile = fetch(
      `http://localhost:5000/api/userdetails/update/${userId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    ).then((res) => res.json());

    const updatePassword = formData.newPassword
      ? fetch(`http://localhost:5000/api/users/${userId}/password`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
          }),
        }).then((res) => res.json())
      : Promise.resolve({ success: true });

    Promise.all([updateProfile, updatePassword])
      .then(([profileRes, passRes]) => {
        if (profileRes.success) {
          setProfile({
            ...profile,
            user: {
              ...profile.user,
              name: formData.name,
              email: formData.email,
            },
            phone: formData.phone,
            address: formData.address,
            gender: formData.gender,
            dob: formData.dob,
          });
        }
        if (passRes.success && formData.newPassword) {
          alert("Password updated successfully!");
          setFormData({ ...formData, currentPassword: "", newPassword: "" });
        }
        setShowModal(false);
      })
      .catch((err) => console.error("Error updating:", err));
  };

  // Fetch Profile
  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:5000/api/userdetails/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProfile(data.details);
          setFormData({
            name: data.details.user?.name || "",
            email: data.details.user?.email || "",
            phone: data.details.phone || "",
            address: data.details.address || "",
            gender: data.details.gender || "",
            dob: data.details.dob || "",
            currentPassword: "",
            newPassword: "",
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
        setLoading(false);
      });
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-12 h-12 border-4 border-green-600 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        <p>Profile not found.</p>
      </div>
    );
  }

  const { user, phone, address, gender, dob } = profile;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-3xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-green-600 to-green-500 p-8 flex flex-col items-center text-white">
          <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-4xl font-bold text-green-600 shadow-lg">
            {user?.name?.charAt(0)}
          </div>
          <h1 className="mt-4 text-2xl font-bold">{user?.name}</h1>
          <p className="text-green-100 text-sm">{user?.email}</p>
        </div>

        {/* Details Section */}
        <div className="p-8 grid gap-6 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <User className="text-green-600" />
            <p className="text-gray-700 font-medium">Name:</p>
            <p className="text-gray-600">{user?.name}</p>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-green-600" />
            <p className="text-gray-700 font-medium">Email:</p>
            <p className="text-gray-600">{user?.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="text-green-600" />
            <p className="text-gray-700 font-medium">Phone:</p>
            <p className="text-gray-600">{phone || "N/A"}</p>
          </div>

          <div className="flex items-center gap-3">
            <Home className="text-green-600" />
            <p className="text-gray-700 font-medium">Address:</p>
            <p className="text-gray-600">{address || "N/A"}</p>
          </div>

          <div className="flex items-center gap-3">
            <Venus className="text-green-600" />
            <p className="text-gray-700 font-medium">Gender:</p>
            <p className="text-gray-600">{gender || "N/A"}</p>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="text-green-600" />
            <p className="text-gray-700 font-medium">Date of Birth:</p>
            <p className="text-gray-600">
              {dob ? new Date(dob).toLocaleDateString() : "N/A"}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
          <div className="flex flex-col justify-center gap-4 p-6 border-t bg-gray-50">
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition w-32 self-center"
            >
              Edit
            </button>
          </div>
              </div>

              {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">
              Edit Profile
            </h2>

            <div className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="gender"
                placeholder="Gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />

              {/* Password Section */}
              <input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                value={formData.currentPassword}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={formData.newPassword}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
