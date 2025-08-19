import React, { useState } from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const [hoveredStat, setHoveredStat] = useState(null);

  const stats = [
    { label: "GPA", value: "8.8/10", icon: "🎓", color: "from-green-500 to-emerald-500" },
    { label: "LeetCode Problems", value: "460+", icon: "💻", color: "from-yellow-500 to-orange-500" },
    { label: "Projects Completed", value: "5+", icon: "🚀", color: "from-blue-500 to-cyan-500" },
    { label: "Internships", value: "2", icon: "💼", color: "from-purple-500 to-pink-500" }
  ];

  const highlights = [
    {
      title: "Academic Excellence",
      description: "B.Tech in Information Technology at Dr. APJ Abdul Kalam Technical University (AKTU) with strong foundation in core CS concepts.",
      icon: "🎓",
      gradient: "from-blue-500 to-purple-500",
      details: ["GPA: 8.8/10", "Core CS Subjects", "Data Structures & Algorithms"]
    },
    {
      title: "Technical Expertise",
      description: "Proficient in full-stack development and DevOps practices with hands-on experience in modern technologies.",
      icon: "⚡",
      gradient: "from-orange-500 to-red-500",
      details: ["MERN Stack", "AWS & Docker", "Cloud Infrastructure"]
    },
    {
      title: "Problem Solving",
      description: "Strong algorithmic thinking with consistent practice and contribution to open-source projects.",
      icon: "🧠",
      gradient: "from-green-500 to-teal-500",
      details: ["460+ LeetCode", "Open Source", "Competitive Programming"]
    }
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate developer with a strong foundation in technology and innovation
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              whileHover={{ y: -5 }}
              onHoverStart={() => setHoveredStat(index)}
              onHoverEnd={() => setHoveredStat(null)}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300`}></div>
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 text-center">
                <motion.div
                  className="text-3xl mb-2"
                  animate={{ scale: hoveredStat === index ? 1.2 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {stat.icon}
                </motion.div>
                <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlights */}
        <div className="grid lg:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${highlight.gradient} rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-500 h-full">
                {/* Header */}
                <div className="flex items-center mb-6">
                  <motion.div
                    className={`w-12 h-12 bg-gradient-to-r ${highlight.gradient} rounded-xl flex items-center justify-center text-xl mr-4 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {highlight.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white">{highlight.title}</h3>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">{highlight.description}</p>

                {/* Details */}
                <div className="space-y-2">
                  {highlight.details.map((detail, detailIndex) => (
                    <motion.div
                      key={detailIndex}
                      className="flex items-center text-gray-400 hover:text-white transition-colors duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + detailIndex * 0.05 + 0.3 }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${highlight.gradient} rounded-full mr-3 flex-shrink-0`}></div>
                      <span className="text-sm">{detail}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-2xl rounded-tr-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">🤝</span>
            Let's Connect
            <motion.span 
              className="ml-2"
              animate={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;