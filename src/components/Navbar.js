import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // ✅ Fetch user details from backend
  const fetchAndAttachDetails = async (baseUser) => {
    if (!baseUser || !baseUser._id) return baseUser;

    try {
      const res = await fetch(`/api/userdetails/${baseUser._id}`);
      if (!res.ok) return baseUser;

      const json = await res.json();
      if (json.success && json.details) {
        const details = json.details;

        // merge with base user
        const merged = { ...baseUser, ...details, ...details.user };
        localStorage.setItem("user", JSON.stringify(merged));
        setUser(merged);
        return merged;
      }
    } catch (err) {
      console.error("Error fetching details:", err);
    }
    return baseUser;
  };

  // ✅ Load user from storage + fetch details
  useEffect(() => {
    const loadUser = async () => {
      const raw = localStorage.getItem("user") || localStorage.getItem("warden");
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setUser(parsed);
          await fetchAndAttachDetails(parsed);
        } catch (e) {}
      }
    };

    loadUser();

    // ✅ Update after login event (instant, no refresh)
    const handleLogin = async () => {
      const raw = localStorage.getItem("user") || localStorage.getItem("warden");
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setUser(parsed);
          await fetchAndAttachDetails(parsed);
        } catch (e) {}
      }
    };

    window.addEventListener("userLoggedIn", handleLogin);
    return () => window.removeEventListener("userLoggedIn", handleLogin);
  }, []);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("warden");
    setUser(null);
    setDropdownOpen(false);
    navigate("/login/warden");
  };

  return (
    <nav className="flex font-sans justify-between items-center px-8 py-4">
      {/* Left: Logo (UNCHANGED) */}
      <div className="pl-14 flex items-center">
        <div className="h-11 w-11 flex items-center">   
          <img src="./assests/Logo.png" alt="IIT Patna Logo" className="h-10 w-10" />   
        </div>
        <h1 className="text-xl font-bold text-gray-800 ml-2">IIT Patna</h1>
      </div>

      <div className="flex items-center space-x-2 pr-12 relative">
        <Link to="/about" className="text-gray-700 px-3 hover:text-green-600 font-bold">About Us</Link>

        {!user ? (
          <Link
            to="/login/warden"
            className="bg-green-500 px-11 py-1 rounded text-white"
          >
            Login →
          </Link>
        ) : (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={(e) => { e.stopPropagation(); setDropdownOpen((s) => !s); }}
              className="w-10 h-10 rounded-full bg-green-500 text-white font-bold flex items-center justify-center"
            >
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border p-4 z-50">
                {/* ...dropdown content... */}
                <div className="flex items-center gap-3 border-b pb-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{user.name || "Unknown"}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 text-white py-1 rounded"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
