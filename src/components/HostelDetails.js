import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Utensils, Shield, Snowflake, BedDouble } from "lucide-react";

// ------------------- Main Component -------------------
export default function HostelDetails() {
  const { id } = useParams();
  const [hostel, setHostel] = useState(null);
  const [open, setOpen] = useState(false); // modal state

  useEffect(() => {
    const fetchHostel = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/properties/${id}`);
        const data = await res.json();
        setHostel(data.property);
      } catch (err) {
        console.error("Error fetching hostel", err);
      }
    };
    fetchHostel();
  }, [id]);

  if (!hostel) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.img
          src={hostel.images?.[0]}
          alt="main"
          className="col-span-2 w-full h-[450px] object-cover rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        />
        <div className="grid grid-cols-2 gap-2">
          {hostel.images?.slice(1, 5).map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`img-${i}`}
              className="w-full h-[220px] object-cover rounded-lg"
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </div>

      {/* Hostel Info */}
      <div className="mt-6 flex flex-col md:flex-row md:justify-between md:items-center">
        <div>
          <h1 className="text-4xl font-bold mt-3 pb-2 text-orange-400">
            {hostel.name || "View Hostel"}
          </h1>
          <p className="text-gray-600 mt-1">
            📍 {hostel.location}, {hostel.state}
          </p>
          <p className="text-2xl font-semibold text-blue-600 mt-2">
            ₹{hostel.price}/month
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="mt-4 md:mt-0 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-orange-600 transition"
        >
          Pre-Book Now
        </button>
      </div>

      {/* Description */}
      <motion.div
        className="mt-6 text-gray-700 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {hostel.description}
      </motion.div>

      {/* Facilities */}
      <div className="mt-8 bg-gray-50 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Facility icon={<Wifi className="h-8 w-8 text-blue-500" />} label="Wi-Fi" />
          <Facility icon={<Utensils className="h-8 w-8 text-green-500" />} label="Food" />
          <Facility icon={<Snowflake className="h-8 w-8 text-cyan-500" />} label="AC Rooms" />
          <Facility icon={<Shield className="h-8 w-8 text-red-500" />} label="Security" />
          <Facility icon={<BedDouble className="h-8 w-8 text-purple-500" />} label="Furnished" />
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions ❓</h2>
        <div className="space-y-4">
          {faqList.map((faq, i) => (
            <details key={i} className="group border rounded-lg p-4">
              <summary className="flex justify-between items-center cursor-pointer">
                <span className="font-medium">{faq.q}</span>
                <motion.span
                  className="transition group-open:rotate-180"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 0 }}
                  whileHover={{ scale: 1.2 }}
                >
                  ⬇️
                </motion.span>
              </summary>
              <p className="mt-2 text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gradient-to-br from-orange-100 via-white to-blue-100 rounded-2xl shadow-2xl p-6 w-full max-w-lg relative"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
              >
                ✖
              </button>

              <h2 className="text-2xl font-bold text-center text-orange-600 mb-4">
                🏠 Pre-Book Your Hostel
              </h2>

              <BookingForm hostelId={id} onBookingSuccess={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ------------------- Facility Component -------------------
function Facility({ icon, label }) {
  return (
    <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center">
      {icon}
      <p className="mt-2 text-sm">{label}</p>
    </motion.div>
  );
}

// ------------------- Booking Form -------------------
function BookingForm({ hostelId, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    role: "",
    request: "",
  });
  const [success, setSuccess] = useState(false);

  const rawUser = localStorage.getItem("user");
  const currentUser = rawUser ? JSON.parse(rawUser) : null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookingData = {
      ...formData,
      hostelId,
      userId: currentUser ? currentUser._id : null,
    };

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({ name: "", phone: "", date: "", role: "", request: "" });
        if (onBookingSuccess) onBookingSuccess();
      }
    } catch (err) {
      console.error("Booking Error:", err);
      // No failure alert
    }
  };

  if (success) {
    return (
      <div className="text-center py-10">
        <h3 className="text-2xl font-bold text-green-600">✅ Booking Accepted!</h3>
        <p className="mt-2 text-gray-700">
          Your booking for hostel ID <b>{hostelId}</b> has been confirmed.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      {/* Name */}
      <div className="flex items-center border rounded-lg p-3 bg-white shadow-sm">
        <span className="text-blue-500 mr-3">👤</span>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full focus:outline-none"
          required
        />
      </div>

      {/* Phone */}
      <div className="flex items-center border rounded-lg p-3 bg-white shadow-sm">
        <span className="text-green-500 mr-3">📞</span>
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full focus:outline-none"
          required
        />
      </div>

      {/* Date */}
      <div className="flex items-center border rounded-lg p-3 bg-white shadow-sm">
        <span className="text-orange-500 mr-3">📅</span>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full focus:outline-none"
          required
        />
      </div>

      {/* Role */}
      <div className="border rounded-lg p-4 bg-white shadow-sm">
        <p className="font-medium mb-2 text-gray-700">👨‍🎓 Are you a student or salaried?</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="student"
              checked={formData.role === "student"}
              onChange={handleChange}
            />
            <span>Student</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="salaried"
              checked={formData.role === "salaried"}
              onChange={handleChange}
            />
            <span>Salaried</span>
          </label>
        </div>
      </div>

      {/* Special Request */}
      <div className="flex items-start border rounded-lg p-3 bg-white shadow-sm">
        <span className="text-purple-500 mr-3 mt-1">📝</span>
        <textarea
          name="request"
          placeholder="Any special request?"
          rows="3"
          value={formData.request}
          onChange={handleChange}
          className="w-full focus:outline-none"
        ></textarea>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ✅ Confirm Pre-Booking
      </motion.button>
    </form>
  );
}

// ------------------- FAQ Data -------------------
const faqList = [
  {
    q: "What is the check-in and check-out time?",
    a: "Check-in is usually after 12 PM and check-out before 11 AM. It may vary by hostel.",
  },
  {
    q: "Is food included in the rent?",
    a: "Some hostels provide food packages, while others charge separately. Please check with the warden.",
  },
  {
    q: "Are visitors allowed?",
    a: "Visitors are usually allowed only during the day. Overnight stays may not be permitted.",
  },
  {
    q: "Is WiFi available?",
    a: "Yes, most hostels provide high-speed WiFi at no additional cost.",
  },
];
