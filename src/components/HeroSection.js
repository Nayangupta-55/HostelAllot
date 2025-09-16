import React from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();
  return (
      <section
      className="flex flex-col md:flex-row items-center justify-between px-6 py-12 bg-cover bg-center">

      <div className="md:w-1/2 space-y-5">
        <h2 className="text-5xl pt-8 pl-16 font-bold text-green-500">HOSTEL ALLOT</h2>
        <p className="text-[15px] font-sans pl-16 text-gray-700">
          From Application to Allotment — Fully Digital Hostel Experience for <strong> IIT Patna Students</strong>.
        </p>
        <p className="text-[18px] pt-7 pb-7 font-bold pl-16 text-gray-600">
          HostelAllot is a powerful and user-friendly hostel management system that streamlines the entire allotment process – from student application to room assignment and request handling – all in one secure platform.
        </p>

        <button className="ml-16 bg-green-500 text-white  px-6 py-2 rounded hover:bg-blue-700">
          Get Started →
        </button>
      </div>

      <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
        <div className="w-77 h-45 bg-gray-300 flex items-center justify-center rounded text-gray-700">
          <img src="./compf.png" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
