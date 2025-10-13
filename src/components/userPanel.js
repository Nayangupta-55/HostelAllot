import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function UserPanel() {
  const [hostels, setHostels] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [activeState, setActiveState] = useState(null);

  const navigate = useNavigate();

  // Fetch hostels from backend
  useEffect(() => {
    const fetchHostels = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/properties");
        const data = await res.json();
        setHostels(data.properties || []);
      } catch (err) {
        console.error("Error fetching hostels", err);
      }
    };
    fetchHostels();
  }, []);

  // Format hostels
  const allHostels = hostels.map((h) => ({
    id: h._id,
    state: h.state,
    name: h.name,
    location: h.location,
    price: h.price,
    frontImg: h.frontImg,
    images: h.images,
    description: h.description,
    facilities: h.facilities
  }));

  // States for sub-tabs
  const states = [...new Set(hostels.map((h) => h.state))];

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Explore <span className="text-blue-600">Hostels</span>
        </h1>
        <p className="text-gray-500 mt-2">
          Browse hostels by state or explore all listings
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center space-x-6 border-b border-gray-200 mb-6">
        <button
          onClick={() => {
            setActiveTab("all");
            setActiveState(null);
          }}
          className={`pb-3 px-6 font-medium transition-all ${
            activeTab === "all"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-blue-500"
          }`}
        >
          All States
        </button>
        <button
          onClick={() => setActiveTab("states")}
          className={`pb-3 px-6 font-medium transition-all ${
            activeTab === "states"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-blue-500"
          }`}
        >
          States
        </button>
      </div>

      {/* Sub-tabs */}
      {activeTab === "states" && (
        <div className="flex justify-center flex-wrap gap-3 mb-6">
          {states.map((st, idx) => (
            <button
              key={idx}
              onClick={() => setActiveState(st)}
              className={`pb-3 px-6 font-medium transition-all ${
                activeState === st
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-500"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* Hostel Cards */}
      <div className="flex-1 px-6 pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab === "all" ? "all" : activeState || "none"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {(activeTab === "all"
              ? allHostels
              : hostels.filter((h) => h.state === activeState)
            ).map((h, idx) => (
              <motion.div
                key={idx}
                className="rounded-xl overflow-hidden bg-white shadow hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                
              >
                <img
                  src={h.frontImg}
                  alt={h.name}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">{h.name}</h3>
                  <p className="text-sm text-gray-500">{h.location}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    ₹{h.price}/month
                  </p>
                  <p onClick={() => navigate(`/hostel/${h.id}`)} className="text-xs text-blue-500 mt-2">
                    Click to view details
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
