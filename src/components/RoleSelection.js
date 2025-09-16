import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserGraduate, FaUserTie } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
    const navigate = useNavigate();

    const handleRoleClick = (role) => {
        navigate(`/login/${role}`);
    };

    return (
        <div className="min-h-screen bg-green-50 flex items-center justify-center pt-5 px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-xl"
            >
                <h1 className="text-4xl font-bold text-green-700 mb-4">
                    Access Hostel Services – Tailored for You
                </h1>
                <p className="text-green-900 mb-10 text-sm md:text-base">
                    Welcome to the Hostel Allotment Portal of <b>IIT Patna</b>. Whether you're a <b>student looking to apply or check hostel status</b>, or a <b>warden managing room allotments</b>, start by selecting your role to continue.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-pointer bg-green-400 hover:bg-green-500 text-white p-8 rounded-2xl shadow-lg w-64"
                        onClick={() => handleRoleClick("student")}
                    >
                        <div className="flex flex-col items-center space-y-3">
                            <FaUserGraduate className="text-5xl" />
                            <span className="text-xl font-semibold">Student</span>
                        </div>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-pointer bg-white border border-green-300 hover:border-green-500 text-green-800 p-8 rounded-2xl shadow-lg w-64"
                        onClick={() => handleRoleClick("warden")}
                    >
                        <div className="flex flex-col items-center space-y-3">
                            <FaUserTie className="text-5xl text-green-700" />
                            <Link to="/login/warden" className="text-xl font-semibold">
                                Warden
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
