import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaInstagram, FaPhone } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { socialLinks } from "../constants";
import Resume from "../../HARSH-PATEL-Resume.pdf";

const Home = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Map social links to icons
  const getSocialIcon = (name) => {
    switch (name.toLowerCase()) {
      case "github":
        return FaGithub;
      case "linkedin":
        return FaLinkedin;
      case "instagram":
        return FaInstagram;
      case "contact":
        return FaPhone;
      default:
        return FaGithub;
    }
  };

  const handleViewWork = () => {
    navigate("/projects");
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full opacity-10 blur-3xl animate-pulse delay-500"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-pink-400 to-orange-600 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Greeting with time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
              {currentTime.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}{" "}
              • Welcome to my portfolio
            </p>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight pb-2"
          >
            Harsh Patel
          </motion.h1>

          {/* Animated subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8"
          >
            <TypeAnimation
              sequence={[
                "Software Engineer",
                2000,
                "Full Stack Developer",
                2000,
                "Problem Solver",
                2000,
                "Creative Thinker",
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-2xl md:text-3xl font-medium text-gray-700 dark:text-gray-200"
              repeat={Infinity}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            I craft digital experiences that combine elegant design with
            powerful functionality. Passionate about creating innovative
            solutions that make a difference in people's lives.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            {/* <button
              onClick={handleViewWork}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View My Work
            </button> */}
            <button
              onClick={handleViewWork}
              className="
                relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full
                overflow-hidden
                transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl
                hover:from-blue-700 hover:to-purple-700
                before:absolute before:top-0 before:-left-full before:w-full before:h-full
                before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent
                before:transform before:skew-x-[-45deg]
                hover:before:left-full
                before:transition-all before:duration-700
              "
            >
              View My Work
            </button>
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="
                relative px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold rounded-full
                overflow-hidden
                hover:bg-blue-100 hover:scale-105 dark:hover:bg-gray-800
                transition-all duration-300
                before:absolute before:top-0 before:-left-full before:w-full before:h-full
                before:bg-gradient-to-r before:from-transparent before:via-white/30 dark:before:via-white/10 before:to-transparent
                before:transform before:skew-x-[-45deg]
                hover:before:left-full
                before:transition-all before:duration-700
              "
            >
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center space-x-6"
          >
            {socialLinks.map((social, index) => {
              const IconComponent = getSocialIcon(social.name);
              return (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  aria-label={social.name}
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
