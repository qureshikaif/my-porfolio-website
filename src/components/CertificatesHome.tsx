"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Verified } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  category: string;
  color: string;
  level: string;
  skills: string[];
  description: string;
  verified: boolean;
  link?: string;
};

const certificates: Certificate[] = [
  {
    id: "google-project-management",
    title: "Google Project Management Professional Certificate",
    issuer: "Google",
    issueDate: "December 2024",
    credentialId: "LW026CYHFNM1",
    category: "Project Management",
    color: "from-blue-500 to-blue-600",
    level: "Professional",
    skills: ["Project Management", "Agile Project Management"],
    description:
      "Professional certificate covering project planning, execution, and Agile project management.",
    verified: true,
    link: "https://coursera.org/verify/professional-cert/LW026CYHFNM1",
  },
  {
    id: "meta-intro-front-end",
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    issueDate: "August 2023",
    credentialId: "FYDQ4CYEZ6GT",
    category: "Frontend Development",
    color: "from-blue-500 to-blue-600",
    level: "Foundational",
    skills: ["JavaScript"],
    description:
      "Introductory course on front-end web development by Meta.",
    verified: true,
    link: "https://www.coursera.org/account/accomplishments/verify/FYDQ4CYEZ6GT",
  },
  {
    id: "mlh-web-designing",
    title: "CIT (Web Designing)",
    issuer: "Malaysian Learning Hub",
    issueDate: "November 2020",
    category: "Frontend Development",
    color: "from-blue-500 to-blue-600",
    level: "Intermediate",
    skills: ["HTML5", "CSS", "jQuery", "PHP"],
    description:
      "Certificate in information technology focused on web designing.",
    verified: true,
    link: "https://drive.google.com/file/d/1AK_re7r0VUxKixzOSGxZsxl6J-8vPaWb/view?usp=sharing",
  },
  {
    id: "sololearn-html",
    title: "Theoretical Understanding of HTML",
    issuer: "Sololearn",
    issueDate: "September 2020",
    category: "Frontend Development",
    color: "from-blue-500 to-blue-600",
    level: "Foundational",
    skills: ["HTML", "HTML5"],
    description:
      "Foundational certification covering HTML essentials.",
    verified: true,
  },
  {
    id: "sololearn-css",
    title: "Theoretical Understanding of CSS",
    issuer: "Sololearn",
    issueDate: "September 2020",
    category: "Frontend Development",
    color: "from-blue-500 to-blue-600",
    level: "Foundational",
    skills: ["CSS"],
    description:
      "Foundational certification covering CSS essentials.",
    verified: true,
  },
  {
    id: "aptech-c",
    title: "Elementary Programming with C",
    issuer: "Aptech",
    issueDate: "November 2018",
    category: "Programming",
    color: "from-blue-500 to-blue-600",
    level: "Foundational",
    skills: ["C"],
    description:
      "Introductory programming course in the C language.",
    verified: true,
  },
  {
    id: "sgtdp-hackathon",
    title: "3rd Place - SGTDP Hackathon 2026",
    issuer: "Sofstica Solutions",
    issueDate: "2026",
    category: "Achievements",
    color: "from-blue-500 to-blue-600",
    level: "Award",
    skills: ["AI", "DNS Security", "Teamwork"],
    description:
      "Built DNS Exfiltration Triage Console, an AI-powered DNS security intelligence tool, in 48 hours with a teammate.",
    verified: false,
  },
  {
    id: "code-in-the-dark",
    title: "1st Place - Code in the Dark",
    issuer: "BUCIS, Bahria University",
    issueDate: "December 2024",
    category: "Achievements",
    color: "from-blue-500 to-blue-600",
    level: "Award",
    skills: ["HTML", "CSS"],
    description:
      "Recreated a user interface from a reference design without previewing the output, at SuperComp 2024.",
    verified: false,
  },
  {
    id: "coders-clash",
    title: "Top 10 - Coder's Clash",
    issuer: "BUCIS, Bahria University",
    issueDate: "May 2024",
    category: "Achievements",
    color: "from-blue-500 to-blue-600",
    level: "Award",
    skills: ["Algorithms", "Problem Solving"],
    description:
      "Solved timed algorithmic challenges on HackerRank in a speed programming competition.",
    verified: false,
  },
];

const categories = [
  { name: "All", color: "from-gray-500 to-gray-700" },
  { name: "Project Management", color: "from-blue-500 to-blue-600" },
  { name: "Frontend Development", color: "from-blue-500 to-blue-600" },
  { name: "Programming", color: "from-blue-500 to-blue-600" },
  { name: "Achievements", color: "from-blue-500 to-blue-600" },
];

const CertificatesHome = () => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredCertificates =
    selectedCategory === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCategory);

  return (
    <div className="bg-[#0a1114] px-5 py-16 sm:px-8 lg:py-24 lg:px-24 text-white overflow-hidden relative">
      <SectionHeading
        title="Certifications &"
        accent="Achievements"
      />

      {/* Category Filters */}
      <Reveal className="filter-section flex flex-wrap justify-center gap-2 mb-8 sm:gap-4 lg:mb-12">
        {categories.map((category) => (
          <motion.button
            key={category.name}
            className={`filter-button px-4 py-2.5 rounded-full border text-xs sm:px-6 sm:text-sm uppercase tracking-wider transition-all duration-300 ${
              selectedCategory === category.name
                ? `bg-gradient-to-r ${category.color} text-white border-transparent shadow-lg`
                : "border-gray-700 text-gray-300 hover:border-cyan-400/50 hover:text-white"
            }`}
            onClick={() => setSelectedCategory(category.name)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category.name}
          </motion.button>
        ))}
      </Reveal>

      {/* Certificates Grid */}
      <div className="certificates-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
        {filteredCertificates.map((certificate, index) => (
          <Reveal key={certificate.id} delay={(index % 3) * 0.1} className="h-full">
          <motion.div
            className="certificate-card group h-full"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="relative h-full">
              {/* Certificate Card */}
              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-5 lg:p-6 group-hover:border-gray-600 transition-all duration-300 h-full overflow-hidden">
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
                        <span className="text-sm font-medium text-gray-300">
                          {certificate.level}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 uppercase tracking-wide">
                        {certificate.category}
                      </span>
                    </div>
                  </div>

                  {certificate.verified && (
                    <motion.div
                      className="flex items-center gap-1 text-blue-400"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Verified className="size-4" />
                      <span className="text-xs">Verified</span>
                    </motion.div>
                  )}
                </div>

                {/* Title and Issuer */}
                <div className="mb-4">
                  <h3 className="font-display text-lg font-bold mb-2 group-hover:text-white transition-all duration-300">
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
                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-cyan-300 hover:text-white"
                    >
                      View credential
                    </a>
                  )}
                </div>

                {/* Credential ID */}
                {certificate.credentialId && (
                  <div className="mt-3 pt-3 border-t border-gray-800">
                    <p className="text-xs text-gray-500">
                      ID: {certificate.credentialId}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
          </Reveal>
        ))}
      </div>



    </div>
  );
};

export default CertificatesHome;
