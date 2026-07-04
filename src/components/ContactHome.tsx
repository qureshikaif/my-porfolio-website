"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { Marquee } from "./ui/marquee";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  MapPin,
  MessageSquare,
  Heart,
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
    url: "https://linkedin.com/in/kaif-qureshi-087ab6259",
    icon: Linkedin,
    color: "from-blue-500 to-blue-700",
    hoverColor: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-500/20",
    description: "Professional networking & career updates",
  },
  {
    name: "Email",
    handle: "kaifqureshi.dev@gmail.com",
    url: "mailto:kaifqureshi.dev@gmail.com",
    icon: Mail,
    color: "from-red-500 to-red-700",
    hoverColor: "from-red-400 to-red-600",
    bgColor: "bg-red-500/20",
    description: "Direct communication & collaboration",
  },
  {
    name: "Portfolio",
    handle: "My Work",
    url: "https://kaif-qureshi.vercel.app",
    icon: ExternalLink,
    color: "from-purple-500 to-purple-700",
    hoverColor: "from-purple-400 to-purple-600",
    bgColor: "bg-purple-500/20",
    description: "Showcase of my projects & skills",
  },
];

const floatingEmojis = [
  { emoji: "💻", position: { top: "10%", left: "15%" }, delay: 0 },
  { emoji: "☕", position: { top: "20%", right: "20%" }, delay: 0.5 },
  { emoji: "🚀", position: { bottom: "25%", left: "10%" }, delay: 1 },
  { emoji: "🎯", position: { top: "60%", right: "10%" }, delay: 1.5 },
  { emoji: "⚡", position: { bottom: "40%", right: "25%" }, delay: 2 },
  { emoji: "🎨", position: { top: "40%", left: "5%" }, delay: 2.5 },
  { emoji: "🔥", position: { bottom: "15%", right: "40%" }, delay: 3 },
  { emoji: "🌟", position: { top: "80%", left: "30%" }, delay: 3.5 },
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
      {/* Enhanced background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Floating Background Emojis */}
      <div className="floating-emojis absolute inset-0 pointer-events-none">
        {floatingEmojis.map((item, index) => (
          <motion.div
            key={index}
            className="floating-emoji absolute text-4xl opacity-20"
            style={item.position}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: item.delay,
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </div>

      <SectionHeading
        index="08"
        kicker="What's next"
        title={`Let's`}
        accent="Connect"
      />

      <Reveal>
        <p className="text-xl text-gray-300 text-center max-w-4xl mx-auto mb-16 leading-relaxed">
          Ready to collaborate on something amazing? {`I'm`} just a message
          away! Whether {`it's`} a{" "}
          <span className="text-white font-semibold">new project</span>,{" "}
          <span className="text-white font-semibold">freelance work</span>, or
          just a{" "}
          <span className="text-white font-semibold">friendly chat</span> about
          tech.
        </p>
      </Reveal>

      {/* Contact Cards */}
      <div className="contact-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {contactMethods.map((method, index) => (
          <Reveal key={index} delay={index * 0.1} className="h-full">
          <motion.div
            className={`contact-card contact-card-${index} group cursor-pointer h-full`}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.open(method.url, "_blank")}
            onMouseEnter={() => handleCardHover(index, true)}
            onMouseLeave={() => handleCardHover(index, false)}
          >
            <div className="relative h-full">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${method.color} ${
                  hoveredCard === index ? 'opacity-25' : 'opacity-10'
                } rounded-2xl blur-xl group-hover:opacity-20 transition-all duration-300`}
              />
              
              {/* Additional glow effect for hovered card */}
              {hoveredCard === index && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${method.hoverColor} opacity-30 rounded-2xl blur-2xl`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.3, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                />
              )}

                              <div className={`relative bg-gray-900/50 backdrop-blur-sm border ${
                  hoveredCard === index ? 'border-gray-600' : 'border-gray-800'
                } rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 h-full flex flex-col items-center text-center`}>
                <div
                  className={`w-16 h-16 rounded-full ${method.bgColor} flex items-center justify-center mb-4 ${
                    hoveredCard === index ? 'scale-110' : ''
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  <method.icon className={`w-8 h-8 text-white ${
                    hoveredCard === index ? 'animate-pulse' : ''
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
              <MapPin className="w-8 h-8 text-green-400 mx-auto mb-3" />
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
              <Heart className="w-8 h-8 text-pink-400 mx-auto mb-3" />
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
        <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 max-w-3xl mx-auto">
          <motion.div
            className="text-4xl mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            🚀
          </motion.div>

          <h2 className="font-display text-2xl font-bold mb-4">
            <span className="text-white">
              Ready to Build Something Amazing?
            </span>
          </h2>

          <p className="text-gray-300 mb-6 leading-relaxed">
            {`I'm`} always excited to work on new projects and collaborate with
            passionate people. {`Let's`} turn your ideas into reality!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="mailto:kaifqureshi.dev@gmail.com"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/kaif-qureshi-087ab6259"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-5 h-5" />
              <span>Connect on LinkedIn</span>
            </motion.a>
          </div>
        </div>
      </Reveal>

      {/* Outlined marquee band */}
      <div className="relative mt-24 -mx-8 lg:-mx-24">
        <Marquee duration={28}>
          {[
            "LET'S BUILD SOMETHING",
            "AVAILABLE FOR WORK",
            "FULL STACK DEVELOPER",
          ].map((phrase) => (
            <span
              key={phrase}
              className="flex items-center gap-6 whitespace-nowrap"
            >
              <span className="text-stroke font-display text-6xl font-extrabold uppercase lg:text-8xl">
                {phrase}
              </span>
              <span className="text-gradient font-display text-5xl lg:text-7xl">
                ✦
              </span>
            </span>
          ))}
        </Marquee>

        <p className="mt-12 text-center font-mono text-xs uppercase tracking-[0.35em] text-gray-500">
          © {new Date().getFullYear()} Mohammad Kaif Qureshi — Karachi, PK
        </p>
      </div>
    </div>
  );
};

export default ContactHome;
