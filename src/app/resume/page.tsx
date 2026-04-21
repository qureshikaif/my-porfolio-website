"use client";
import React from "react";
import Iframe from "react-iframe";

const RESUME_URL = "https://my-resume-wheat-zeta.vercel.app";

const Resume = () => {
  const handleDownload = () => {
    const printWindow = window.open(RESUME_URL, "_blank", "noopener,noreferrer");
    if (printWindow) {
      printWindow.focus();
    }
  };

  return (
    <div className="bg-[#0e191e] py-10 px-8 lg:px-24 text-white">
      <h1 className="lg:text-6xl text-3xl font-extrabold text-center">
        Resume
      </h1>
      <div className="flex justify-center mt-10">
        <Iframe
          url={RESUME_URL}
          title="Resume"
          className="w-full h-screen no-scrollbar"
        />
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={handleDownload}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Download as PDF
        </button>
      </div>
    </div>
  );
};

export default Resume;
