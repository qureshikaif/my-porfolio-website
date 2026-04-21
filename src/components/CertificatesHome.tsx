"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Verified } from "lucide-react";

const certificates = [
  {
    id: "google-project-management",
    title: "Google Project Management Certificate",
    issuer: "Coursera",
    issueDate: "March 2024",
    credentialId: "GOOGLE-PM-2024-001",
    category: "Project Management",
    color: "from-yellow-500 to-red-500",
    level: "Professional",
    skills: ["Project Management", "Agile", "Scrum", "Stakeholder Management"],
    description:
      "Comprehensive program covering project planning, execution, Agile methodologies, and effective team leadership.",
    verified: true,
    link: "#",
  },
  {
    id: "mlh-web-designing",
    title: "Web Designing",
    issuer: "Malaysian Learning Hub (MLH)",
    issueDate: "January 2024",
    credentialId: "MLH-WEB-2024-007",
    category: "Frontend Development",
    color: "from-blue-500 to-cyan-500",
    level: "Intermediate",
    skills: ["HTML", "CSS", "Responsive Design", "UI Fundamentals"],
    description:
      "Hands-on program covering web design principles, responsive layouts, and modern UI practices.",
    verified: true,
    link: "#",
  },
  {
    id: "meta-frontend-web-development",
    title: "Meta Front-End Developer Certificate",
    issuer: "Coursera",
    issueDate: "November 2023",
    credentialId: "META-FED-2023-156",
    category: "Frontend Development",
    color: "from-blue-600 to-indigo-600",
    level: "Professional",
    skills: ["React", "JavaScript", "HTML", "CSS", "UX Principles"],
    description:
      "Professional certificate covering modern front-end development with React, JavaScript, and responsive design.",
    verified: true,
    link: "#",
  },
  {
    id: "sololearn-html-css-js",
    title: "HTML, CSS & JavaScript",
    issuer: "SoloLearn",
    issueDate: "September 2023",
    credentialId: "SOLO-WEB-2023-089",
    category: "Frontend Development",
    color: "from-orange-500 to-pink-500",
    level: "Foundational",
    skills: ["HTML", "CSS", "JavaScript", "DOM"],
    description:
      "Foundational web development certification covering HTML, CSS, and JavaScript essentials.",
    verified: true,
    link: "#",
  },
];

const categories = [
  { name: "All", color: "from-gray-500 to-gray-700" },
  { name: "Project Management", color: "from-yellow-500 to-red-500" },
  { name: "Frontend Development", color: "from-blue-500 to-cyan-500" },
];

const CertificatesHome = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredCertificates =
    selectedCategory === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCategory);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Foundational":
        return "text-gray-300";
      case "Intermediate":
        return "text-gray-300";
      case "Professional":
        return "text-gray-300";
      case "Advanced":
        return "text-gray-300";
      case "Expert":
        return "text-gray-300";
      default:
        return "text-gray-400";
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "Expert":
        return "⭐⭐⭐";
      case "Advanced":
        return "⭐⭐";
      case "Professional":
        return "⭐";
      default:
        return "📋";
    }
  };

  return (
    <div
      ref={sectionRef}
      className="bg-[#0e191e] py-20 px-8 lg:px-24 text-white overflow-hidden relative"
    >
      <motion.h1
        className="lg:text-6xl text-3xl font-extrabold text-center mb-16"
      >
        <span className="text-white">
          Certifications & Achievements
        </span>
      </motion.h1>

      {/* Category Filters */}
      <div className="filter-section flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <motion.button
            key={category.name}
            className={`filter-button px-6 py-3 rounded-full border transition-all duration-300 ${
              selectedCategory === category.name
                ? `bg-gradient-to-r ${category.color} text-white border-transparent shadow-lg`
                : "border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white"
            }`}
            onClick={() => setSelectedCategory(category.name)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category.name}
          </motion.button>
        ))}
      </div>

      {/* Certificates Grid */}
      <div className="certificates-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {filteredCertificates.map((certificate, index) => (
          <motion.div
            key={certificate.id}
            className="certificate-card group"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="relative">
              {/* Gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${certificate.color} opacity-5 rounded-2xl blur-xl`}
              />

              {/* Certificate Card */}
              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-r ${certificate.color} bg-opacity-20`}
                    >
                      <Award className="size-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-medium ${getLevelColor(
                            certificate.level
                          )}`}
                        >
                          {certificate.level}
                        </span>
                        <span className="text-lg">
                          {getLevelIcon(certificate.level)}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 uppercase tracking-wide">
                        {certificate.category}
                      </span>
                    </div>
                  </div>

                  {certificate.verified && (
                    <motion.div
                      className="flex items-center gap-1 text-green-400"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Verified className="size-4" />
                      <span className="text-xs">Verified</span>
                    </motion.div>
                  )}
                </div>

                {/* Title and Issuer */}
                <div className="mb-4">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-white transition-all duration-300">
                    {certificate.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-medium">
                    {certificate.issuer}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {certificate.description}
                </p>

                {/* Skills */}
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-2">Skills Covered:</p>
                  <div className="flex flex-wrap gap-2">
                    {certificate.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-800 text-xs rounded-full text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Calendar className="size-3" />
                    <span>{certificate.issueDate}</span>
                  </div>
                </div>

                {/* Credential ID */}
                <div className="mt-3 pt-3 border-t border-gray-800">
                  <p className="text-xs text-gray-500">
                    ID: {certificate.credentialId}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>



      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
    </div>
  );
};

export default CertificatesHome;
