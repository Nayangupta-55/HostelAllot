import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get("http://localhost:5000/api/users/login", {
        params: { email, password },
      });

      if (res.data.success) {
        const user = res.data.user; // backend returns user object
        const userId = user._id;

        // Save in localStorage (single key)
        localStorage.setItem("user", JSON.stringify(user));

        // Trigger Navbar to update instantly (Option 1)
        window.dispatchEvent(new Event("userLoggedIn"));

        // navigate to dashboard
        navigate(`/warden/${userId}`);
      } else {
        setMessage(res.data.message || "Login failed");
      }
    } catch (error) {
      if (error.response) {
        setMessage(`❌ ${error.response.data.message}`);
      } else {
        setMessage("⚠️ Something went wrong");
      }
    }
  };

  const handleGoogleLogin = () => {
    alert("Google login clicked (Firebase not connected)");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg flex overflow-hidden">
        <div className="w-1/2 bg-[#004D40] p-10 text-white flex flex-col justify-center">
          <div className="text-center mb-8">
            <img src="/avatar.png" alt="Avatar" className="w-16 h-16 rounded-full mx-auto mb-4" />
            <h1 className="text-3xl font-bold">WELCOME</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1">Username (Email)</label>
              <input type="text" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 text-black rounded focus:outline-none" placeholder="Enter username" />
            </div>

            <div>
              <label className="block mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 text-black rounded focus:outline-none" placeholder="Enter password" />
              <p className="text-sm mt-1 text-right">Forgot Password?</p>
            </div>

            <button type="submit" className="w-full bg-yellow-400 text-black py-2 rounded hover:bg-yellow-300 font-semibold">LOGIN</button>

            <button type="button" onClick={handleGoogleLogin} className="w-full mt-2 bg-white border text-[#004D40] py-2 rounded hover:bg-gray-100">
              Sign in with Google
            </button>
          </form>

          {message && <p className="mt-4 text-center text-sm">{message}</p>}
        </div>

        <div className="w-1/2 bg-yellow-400 relative flex items-center justify-center">
          <img src="/student-illustration.png" alt="Student Illustration" className="w-60 h-auto" />
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2">
            <div className="w-10 h-10 bg-[#004D40] rounded-full"></div>
            <div className="w-1 h-12 bg-[#004D40] mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogIn;
