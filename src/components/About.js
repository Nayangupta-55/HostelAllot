import React from "react";

const About = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-100 via-white to-green-50 py-16 px-6 md:px-24 overflow-hidden">
      {/* Background animation bubbles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute w-72 h-72 bg-green-300 opacity-20 rounded-full top-0 left-0 animate-pulse-slow"></div>
        <div className="absolute w-96 h-96 bg-green-200 opacity-10 rounded-full bottom-0 right-0 animate-ping-slow"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-600 mb-6">About HostelAllot</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          <strong>IIT Patna</strong>, one of the premier engineering institutes in India, is not just known for its academic excellence but also for its modern, tech-enabled student infrastructure. Located in Bihta, Bihar, the institute hosts thousands of students from across the country, each residing in well-planned hostel blocks equipped with Wi-Fi, common rooms, mess facilities, and round-the-clock security.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          With the growing number of students and increasing complexity in managing hostel allotments manually, we envisioned <strong>HostelAllot</strong> — a fully digital hostel management platform tailored for IIT Patna students and administrators. This website is designed to simplify the end-to-end process of applying for a hostel, getting allotments based on merit and preferences, submitting change requests, and managing occupancy — all through an intuitive, mobile-friendly interface.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Our primary motive behind building HostelAllot is to eliminate the inefficiencies of traditional hostel allotment, reduce paperwork, enhance transparency, and provide students with a faster and stress-free experience. HostelAllot ensures that allotments are made fairly, based on pre-set priorities, and students are instantly notified of their room assignment and related documents.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          For administrators, the system provides a powerful backend dashboard to manage applications, approve or reject requests, monitor occupancy in real-time, and generate reports with a single click. Features like smart vacancy tracking, automated document generation, and complaint resolution workflows make it an indispensable tool for hostel coordinators.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Whether you are a fresher looking to find your first hostel room or a senior applying for change or extension, HostelAllot makes the journey seamless. With real-time updates, secure authentication, and a responsive UI, students can now complete the entire process from their phones or laptops — anytime, anywhere.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          We believe that every minute saved on logistics is a minute gained for learning, innovating, and growing. HostelAllot is our step toward a smarter, more efficient IIT Patna, where technology drives campus life and simplifies student services. This is not just a website; it’s a digital bridge between students and hostel administration.
        </p>
      </div>
    </section>
  );
};

export default About;
