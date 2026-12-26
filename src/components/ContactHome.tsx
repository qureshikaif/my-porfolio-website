"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  MapPin,
  MessageSquare,
  Briefcase,
} from "lucide-react";

const contactMethods = [
  {
    name: "GitHub",
    handle: "@qureshikaif",
    url: "https://github.com/qureshikaif",
    icon: Github,
    color: "from-gray-600 to-gray-800",
    hoverColor: "from-gray-500 to-gray-700",
    bgColor: "bg-gray-500/20",
    description: "Open source contributions & projects",
  },
  {
    name: "LinkedIn",
    handle: "Mohammad Kaif Qureshi",
    url: "https://www.linkedin.com/in/mohammad-kaif-qureshi-77052a1a5/",
    icon: Linkedin,
    color: "from-blue-500 to-blue-600",
    hoverColor: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/20",
    description: "Professional networking & career updates",
  },
  {
    name: "Email",
    handle: "kaifqureshi.dev@gmail.com",
    url: "mailto:kaifqureshi.dev@gmail.com",
    icon: Mail,
    color: "from-blue-500 to-blue-600",
    hoverColor: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/20",
    description: "Direct communication & collaboration",
  },
  {
    name: "Portfolio",
    handle: "My Work",
    url: "https://kaifqureshi.vercel.app",
    icon: ExternalLink,
    color: "from-blue-500 to-blue-600",
    hoverColor: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/20",
    description: "Showcase of my projects & skills",
  },
];

const ContactHome = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Handle card hover events
  const handleCardHover = (index: number, isHovered: boolean) => {
    setHoveredCard(isHovered ? index : null);
  };

  return (
    <div
      data-section="contact"
      className="bg-gradient-to-b from-[#0a1114] via-[#0e191e] to-[#0a1114] py-24 px-8 lg:px-24 text-white overflow-hidden relative"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        title="Contact"
        accent="Me"
      />

      <Reveal>
        <p className="text-xl text-gray-300 text-center max-w-4xl mx-auto mb-16 leading-relaxed">
          I am open to{" "}
          <span className="text-white font-semibold">full-time roles</span> and{" "}
          <span className="text-white font-semibold">freelance work</span>.
          Email and LinkedIn are the best ways to reach me.
        </p>
      </Reveal>

      {/* Contact Cards */}
      <div className="contact-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {contactMethods.map((method, index) => (
          <Reveal key={index} delay={index * 0.1} className="h-full">
          <motion.div
            className={`contact-card contact-card-${index} group cursor-pointer h-full`}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.open(method.url, "_blank")}
            onMouseEnter={() => handleCardHover(index, true)}
            onMouseLeave={() => handleCardHover(index, false)}
          >
            <div className="relative h-full">
              

                              <div className={`relative bg-gray-900/50 backdrop-blur-sm border ${
                  hoveredCard === index ? 'border-gray-600' : 'border-gray-800'
                } rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 h-full flex flex-col items-center text-center`}>
                <div
                  className={`w-16 h-16 rounded-full ${method.bgColor} flex items-center justify-center mb-4 ${
                    hoveredCard === index ? 'scale-110' : ''
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  <method.icon className={`w-8 h-8 text-white ${
                    ''
                  }`} />
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-all duration-300">
                  {method.name}
                </h3>

                <p className="text-gray-400 text-sm mb-3 group-hover:text-gray-300 transition-colors">
                  {method.handle}
                </p>

                <p className="text-gray-500 text-xs leading-relaxed flex-grow">
                  {method.description}
                </p>

                <div className="mt-4 flex items-center text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                  <span>Click to connect</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </div>
              </div>
            </div>
          </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Contact Details */}
      <Reveal className="contact-details text-center max-w-4xl mx-auto mb-16">
        <h2 className="font-display text-3xl font-bold mb-8">
          <span className="text-white">
            Get in Touch
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="contact-info"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300">
              <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Location</h3>
              <p className="text-gray-400 text-sm">Karachi, Pakistan</p>
              <p className="text-gray-500 text-xs mt-1">GMT +5 Timezone</p>
            </div>
          </motion.div>

          <motion.div
            className="contact-info"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300">
              <MessageSquare className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Response Time</h3>
              <p className="text-gray-400 text-sm">Usually within 24 hours</p>
              <p className="text-gray-500 text-xs mt-1">
                Faster for urgent projects
              </p>
            </div>
          </motion.div>

          <motion.div
            className="contact-info"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300">
              <Briefcase className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Availability</h3>
              <p className="text-gray-400 text-sm">Open to new opportunities</p>
              <p className="text-gray-500 text-xs mt-1">
                Freelance & full-time
              </p>
            </div>
          </motion.div>
        </div>
      </Reveal>

      {/* Call to Action */}
      <Reveal className="text-center">
        <div className="bg-gradient-to-r from-blue-900/20 to-sky-900/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl font-bold mb-4">
            <span className="text-white">
              Have a role or project in mind?
            </span>
          </h2>

          <p className="text-gray-300 mb-6 leading-relaxed">
            Send me the details and I will get back to you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="mailto:kaifqureshi.dev@gmail.com"
              className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-500 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/mohammad-kaif-qureshi-77052a1a5/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-500 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-5 h-5" />
              <span>Connect on LinkedIn</span>
            </motion.a>
          </div>
        </div>
      </Reveal>

      <div className="relative mt-12 -mx-8 lg:-mx-24">
        <p className="mt-12 text-center text-xs uppercase text-gray-500">
          © {new Date().getFullYear()} Mohammad Kaif Qureshi — Karachi, PK
        </p>
      </div>
    </div>
  );
};

export default ContactHome;
