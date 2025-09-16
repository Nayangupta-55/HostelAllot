import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-green-500 py-10 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Tagline */}
        <div>
          <h2 className="text-2xl font-bold">HostelAllot</h2>
          <p className="mt-2 text-sm text-gray-200">
            A smarter way to manage hostel allotments at IIT Patna — digital, transparent, and student-friendly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/features" className="hover:underline">Features</a></li>
            <li><a href="/apply" className="hover:underline">Apply Now</a></li>
            <li><a href="/status" className="hover:underline">Check Status</a></li>
          </ul>
        </div>

        {/* Hostel Info */}
        <div>
          <h3 className="font-semibold mb-2">Hostel Info</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li><a href="/rules" className="hover:underline">Rules & Regulations</a></li>
            <li><a href="/faq" className="hover:underline">FAQ</a></li>
            <li><a href="/wardens" className="hover:underline">Meet the Wardens</a></li>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="font-semibold mb-2">Get in Touch</h3>
          <p className="text-sm text-gray-100">hostelallot@iitp.ac.in</p>
          <p className="text-sm text-gray-100">Patna, Bihar – 801106</p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-gray-300">🌐</a>
            <a href="#" className="hover:text-gray-300">🐦</a>
            <a href="#" className="hover:text-gray-300">📘</a>
            <a href="#" className="hover:text-gray-300">📸</a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-400 pt-4 text-center text-sm text-gray-200">
        © {new Date().getFullYear()} HostelAllot · Built with ❤️ by Team IIT Patna
      </div>
    </footer>
  );
};

export default Footer;
