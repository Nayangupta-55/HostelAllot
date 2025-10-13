import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Feature from "./components/Feature";
import Footer from "./components/Footer";
import About from "./components/About";
import RoleSelection from "./components/RoleSelection";
import LogIn from "./components/LogIn"; 
import WardenDashboard from "./components/WardenDashboard";
import Rooms from "./components/Rooms"; 
import Students from "./components/Students"; 
import Bookings from "./components/Bookings";
import ProfilePage from "./components/ProfilePage";
import UserPanel from "./components/userPanel";   // ✅ Capitalized
import HostelDetails from "./components/HostelDetails";

function App() {
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.text())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Router>
      <div className="font-sans">
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <UserPanel />   {/* ✅ Capitalized */}
                <Feature />
                <Footer />
              </>
            }
          />

          {/* About Page */}
          <Route
            path="/about"
            element={
              <>
                <About />
                <Footer />
              </>
            }
          />

          {/* Login Selection */}
          <Route path="/login/:role" element={<RoleSelection />} />
          <Route path="/login/warden" element={<LogIn />} />

          {/* Warden Dashboard (Dynamic ID) */}
          <Route path="/warden/:id" element={<WardenDashboard />} />

          {/* Other Pages */}
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/students" element={   <Students />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/profile/:userId" element={<ProfilePage />} />

          {/* ✅ Corrected hostel details route */}
          <Route path="/hostel/:id" element={<HostelDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
