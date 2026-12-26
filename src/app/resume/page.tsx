"use client";
import React, { useEffect, useRef } from "react";
import Iframe from "react-iframe";

const RESUME_URL = "https://my-resume-wheat-zeta.vercel.app";
const PAGE_WIDTH = 794; // the resume is a fixed A4 page, 210mm wide

const Resume = () => {
  const previewRef = useRef<HTMLDivElement>(null);

  // Below `lg` the whole page is scaled down to fit the screen.
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const observer = new ResizeObserver(([entry]) => {
      const scale = Math.min(1, entry.contentRect.width / PAGE_WIDTH);
      preview.style.setProperty("--scale", String(scale));
    });
    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  const handleDownload = () => {
    const printWindow = window.open(RESUME_URL, "_blank", "noopener,noreferrer");
    if (printWindow) {
      printWindow.focus();
    }
  };

  return (
    <div className="bg-[#0e191e] px-5 py-10 text-white max-lg:pt-28 sm:px-8 lg:px-24">
      <h1 className="lg:text-6xl text-3xl font-extrabold text-center">
        Resume
      </h1>
      <div
        ref={previewRef}
        className="mx-auto mt-6 flex max-lg:h-[calc(1187px*var(--scale,0.44))] max-lg:max-w-[794px] max-lg:overflow-hidden lg:mt-10 lg:justify-center"
      >
        <Iframe
          url={RESUME_URL}
          title="Resume"
          className="no-scrollbar max-lg:h-[1187px] max-lg:w-[794px] max-lg:shrink-0 max-lg:origin-top-left max-lg:[transform:scale(var(--scale,0.44))] lg:h-screen lg:w-full"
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
