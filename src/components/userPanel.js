import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const states = [
  {
    id: 1,
    name: "Rajasthan",
    images: ["/hostels/rajasthan1.jpg", 
            "/hostels/rajasthan2.jpg", 
            "/hostels/rajasthan3.jpg"]
  },
  {
    id: 2,
    name: "Maharashtra",
    images: ["/images/hostels/maharashtra1.jpg", "/images/hostels/maharashtra2.jpg"]
  },
  {
    id: 3,
    name: "Delhi",
    images: ["/images/hostels/delhi1.jpg", "/images/hostels/delhi2.jpg"]
  },
  {
    id: 4,
    name: "Bihar",
    images: ["/images/hostels/bihar1.jpg", "/images/hostels/bihar2.jpg"]
  }
];

export default function UserPanel() {
  const [activeTab, setActiveTab] = useState("all"); // "all" or "states"
  const [activeState, setActiveState] = useState(null);

  // Combine all images for "All States"
  const allImages = states.flatMap((st) =>
    st.images.map((img, i) => ({ img, state: st.name, index: i }))
  );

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

      {/* Main Tabs */}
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

      {/* Sub-tabs for States */}
      {activeTab === "states" && (
        <div className="flex justify-center flex-wrap gap-3 mb-6">
          {states.map((st) => (
            <button
              key={st.id}
              onClick={() => setActiveState(st)}
              className={`pb-3 px-6 font-medium transition-all  ${
                activeState?.id === st.id
                  ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-blue-500"
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
      )}

      {/* Image Grid */}
      <div className="flex-1  px-6 pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab === "all" ? "all" : activeState?.id || "none"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {activeTab === "all"
              ? allImages.map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="rounded-xl overflow-hidden bg-white shadow hover:shadow-lg transition transform hover:-translate-y-1"
                    whileHover={{ scale: 1.02 }}
                  >
                    <img
                      src={item.img}
                      alt="Hostel"
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800">
                        {item.state} Hostel {item.index + 1}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Click to view details
                      </p>
                    </div>
                  </motion.div>
                ))
              : activeState &&
                activeState.images.map((img, index) => (
                  <motion.div
                    key={index}
                    className="rounded-xl overflow-hidden bg-white shadow hover:shadow-lg transition transform hover:-translate-y-1"
                    whileHover={{ scale: 1.02 }}
                  >
                    <img
                      src={img}
                      alt="Hostel"
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800">
                        {activeState.name} Hostel {index + 1}
                      </h3>
                      <p className="text-sm text-gray-500">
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
