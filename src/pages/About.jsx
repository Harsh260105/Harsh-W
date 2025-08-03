import React, { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../constants";
import { experiences } from "../constants";
import { socialLinks } from "../constants";
import CTA from "../components/CTA";
import Resume from "../../HARSH-PATEL-Resume.pdf";
import PageTransition from "../components/PageTransition.jsx";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCode,
} from "react-icons/fa";

const About = () => {
  const [activeTab, setActiveTab] = useState("about");

  // Group skills by type
  const skillsByType = skills.reduce((acc, skill) => {
    if (!acc[skill.type]) {
      acc[skill.type] = [];
    }
    acc[skill.type].push(skill);
    return acc;
  }, {});

  const tabs = [
    { id: "about", label: "About Me", icon: FaCode },
    { id: "skills", label: "Skills", icon: FaCode },
    { id: "experience", label: "Experience", icon: FaGraduationCap },
  ];

  return (
    <PageTransition>
      <section className="min-h-screen pt-28 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight pb-2">
              About Me
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Passionate developer crafting digital experiences with modern
              technologies
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-12"
          >
            <div className="relative flex bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 ${ 
                    activeTab === tab.id 
                    ? "text-white" 
                    : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" 
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>

                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="bubble"
                      className="absolute inset-0 z-0 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                      style={{ borderRadius: 9999 }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            {/* About Tab */}
            {activeTab === "about" && (
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white leading-tight pb-1">
                      Hello, I'm Harsh Patel
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      I'm a Computer Engineering student at Charusat who loves
                      turning ideas into impactful digital experiences. Building
                      projects from the ground up — whether it's a platform, a
                      tool, or a small feature — is where I learn best.
                    </p>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      Through internships, team projects, and technical events,
                      I've had the chance to apply what I learn in real
                      scenarios and grow with every challenge. I'm especially
                      drawn to how the cloud and DevOps bring everything
                      together.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="flex items-center space-x-3">
                        <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400" />
                        <span className="text-gray-600 dark:text-gray-300">
                          Gujarat, India
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaGraduationCap className="text-blue-600 dark:text-blue-400" />
                        <span className="text-gray-600 dark:text-gray-300">
                          Computer Engineering
                        </span>
                      </div>
                    </div>

                    <a
                      href={Resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <FaDownload />
                      <span>Download Resume</span>
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl p-8 text-white">
                    <h3 className="text-2xl font-bold mb-6">Quick Stats</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Projects Completed</span>
                        <span className="text-2xl font-bold">15+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Technologies</span>
                        <span className="text-2xl font-bold">12+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Experience</span>
                        <span className="text-2xl font-bold">2+ Years</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="mt-8 flex justify-center space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 shadow-lg border border-white/30 dark:border-gray-600/30"
                      >
                        <img
                          src={social.iconUrl}
                          alt={social.name}
                          className="w-5 h-5"
                        />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white leading-tight pb-1">
                    Technical Skills
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    A comprehensive toolkit for building modern web applications
                  </p>
                </motion.div>

                <div className="space-y-12">
                  {Object.entries(skillsByType).map(
                    ([type, typeSkills], index) => (
                      <motion.div
                        key={type}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white capitalize leading-tight pb-1">
                          {type}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                          {typeSkills.map((skill) => (
                            <motion.div
                              key={skill.name}
                              whileHover={{ scale: 1.05 }}
                              className="bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 dark:border-gray-700/30 relative overflow-hidden group"
                            >
                              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 dark:from-gray-700/5 dark:to-gray-700/10 rounded-2xl"></div>

                              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>

                              <div className="relative z-10 flex flex-col items-center space-y-3">
                                <div className="w-16 h-16 bg-white/20 dark:bg-gray-700/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 dark:border-gray-600/30 group-hover:bg-white/30 dark:group-hover:bg-gray-700/30 transition-all duration-300">
                                  <img
                                    src={skill.imageUrl}
                                    alt={skill.name}
                                    className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300"
                                  />
                                </div>
                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 leading-relaxed pb-1">
                                  {skill.name}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === "experience" && (
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white leading-tight pb-1">
                    Work Experience
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    My journey through internships and practical experiences
                  </p>
                </motion.div>

                <div className="space-y-8">
                  {experiences.map((experience, index) => (
                    <motion.div
                      key={experience.company_name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 dark:border-gray-700/30 relative overflow-hidden group"
                    >
                      <div className="flex items-start space-x-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-violet-200 rounded-xl flex items-center justify-center flex-shrink-0">
                          <img
                            src={experience.icon}
                            alt={experience.company_name}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {experience.title}
                              </h3>
                              <p className="text-blue-600 dark:text-blue-400 font-medium">
                                {experience.company_name}
                              </p>
                            </div>
                            <span className="text-sm text-gray-500 dark:text-gray-400 mt-2 md:mt-0">
                              {experience.date}
                            </span>
                          </div>
                          <ul className="space-y-2">
                            {experience.points.map((point, pointIndex) => (
                              <li
                                key={pointIndex}
                                className="text-gray-600 dark:text-gray-300 flex items-start space-x-2"
                              >
                                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
