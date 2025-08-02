import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTA = ({ variant }) => {
  // Define different text messages based on the variant
  const ctaContent = {
    default: {
      title: "Have a project in mind?",
      text: "Let's build something amazing together! I'm always excited to work on new projects and bring innovative ideas to life.",
      btnText: "Contact Me",
    },
    about: {
      title: "Want to know more about me?",
      text: "Let's connect and have a chat! I'd love to hear about your projects and see how we can work together.",
      btnText: "Get In Touch",
    },
    projects: {
      title: "Have a project in mind?",
      text: "Let's build something amazing together! I'm always excited to work on new projects and bring innovative ideas to life.",
      btnText: "Contact Me",
    },
  };

  const content = ctaContent[variant] || ctaContent.default;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-12 backdrop-blur-sm border border-white/20 dark:border-gray-700/30 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight pb-2">
          {content.title}
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {content.text}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <span>{content.btnText}</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </motion.section>
  );
};

export default CTA;
