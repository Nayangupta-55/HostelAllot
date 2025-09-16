import React from "react";

const FeatureCard = ({ title, description }) => (
  <div className="bg-green-100 shadow-md rounded-lg p-6 hover:scale-105 transition-transform duration-300">
    <h3 className="text-xl font-semibold text-black-500 mb-2">{title}</h3>
    <p className="text-sm text-gray-800">{description}</p>
  </div>
);

const StepCard = ({ step, description }) => (
  <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300">
    <h3 className="text-lg font-semibold text-green-700 mb-2">{step}</h3>
    <p className="text-sm text-gray-700">{description}</p>
  </div>
);


const FeaturesPage = () => {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans">

      {/* Explore Features Section */}
      <section className="py-16 px-9 md:px-20 bg-white">
        <h2 className="text-4xl font-bold text-center pb-4 text-green-600 mb-12">
          Explore Our Amazing Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14">
          {/* Feature Card */}
          <FeatureCard
            title="Digital Application"
            description="Students can apply online with ease through a seamless digital form."
          />
          <FeatureCard
            title="Auto Room Allotment"
            description="Rooms are allotted based on preferences and availability automatically by admins."
          />
          <FeatureCard
            title="Request Handling"
            description="Students can raise requests for changes or any complaint, which admins can review easily."
          />
          <FeatureCard
            title="Smart Vacancy Tracking"
            description="System shows real-time availability of rooms and hostel blocks."
          />
          <FeatureCard
            title="Secure & Verified Allotments"
            description="OTP and email verification to ensure authenticity and fairness."
          />
          <FeatureCard
            title="Fully Paperless Workflow"
            description="Go green with 100% digital hostel allotment and management."
          />
        </div>
      </section>

       {/* How it Works Section */}
      <section className="py-16 px-6 md:px-20 pt-3 bg-gray-100">
        <h2 className="text-4xl font-bold text-center  text-green-600 mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {/* Step Card */}
          <StepCard
            step="Step 1: Apply"
            description="Fill out the digital application with your details and preferences."
          />
          <StepCard
            step="Step 2: Get Allotted"
            description="System allocates rooms using priority, course & availability."
          />
          <StepCard
            step="Step 3: Move In"
            description="Check your allotment, download allotment letter, and shift in!"
          />
          <StepCard
            step="Step 1: Apply"
            description="Fill out the digital application with your details and preferences."
          />
          <StepCard
            step="Step 2: Get Allotted"
            description="System allocates rooms using priority, course & availability."
          />
          <StepCard
            step="Step 3: Move In"
            description="Check your allotment, download allotment letter, and shift in!"
          />    
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
