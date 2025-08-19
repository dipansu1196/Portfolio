import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const experiences = [
    {
      title: "AWS DevOps Intern",
      company: "KIET Group of Institutions",
      period: "Jun 2025 – Jul 2025",
      description: "Gained practical knowledge in AWS services, shell scripting, and Linux commands through hands-on projects. Learned about basic Docker containerization and Kubernetes orchestration for DevOps workflows.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.54 16.2c-2.73 2.02-6.7 3.1-10.11 3.1-.48 0-.95-.03-1.41-.08-.46-.05-.91-.13-1.35-.23.68.42 1.46.75 2.31.97.85.22 1.74.33 2.65.33 3.14 0 5.97-.97 8.24-2.59.38-.27.74-.57 1.08-.89-.47.13-.95.25-1.41.39zm8.65-2.51c.68-.51 1.31-1.08 1.88-1.71.57-.63 1.08-1.31 1.52-2.04.44-.73.81-1.5 1.1-2.31.29-.81.44-1.65.44-2.52 0-.87-.15-1.71-.44-2.52-.29-.81-.66-1.58-1.1-2.31-.44-.73-.95-1.41-1.52-2.04-.57-.63-1.2-1.2-1.88-1.71C14.51.97 13.28.44 11.96.44S9.41.97 8.73 1.45c-.68.51-1.31 1.08-1.88 1.71-.57.63-1.08 1.31-1.52 2.04-.44.73-.81 1.5-1.1 2.31-.29.81-.44 1.65-.44 2.52 0 .87.15 1.71.44 2.52.29.81.66 1.58 1.1 2.31.44.73.95 1.41 1.52 2.04.57.63 1.2 1.2 1.88 1.71.68.48 1.91 1.01 3.23 1.01s2.55-.53 3.23-1.01z"/>
          <path d="M18.5 21.5c-.28 0-.56-.11-.77-.32L12 15.46l-5.73 5.72c-.42.42-1.1.42-1.52 0-.42-.42-.42-1.1 0-1.52L10.48 14 4.75 8.27c-.42-.42-.42-1.1 0-1.52.42-.42 1.1-.42 1.52 0L12 12.46l5.73-5.71c.42-.42 1.1-.42 1.52 0 .42.42.42 1.1 0 1.52L13.52 14l5.73 5.66c.42.42.42 1.1 0 1.52-.21.21-.49.32-.77.32z"/>
        </svg>
      ),
      gradient: "from-orange-500 to-yellow-500",
      link: "https://drive.google.com/file/d/1t4jICKcEVJnzUvKOglYIvKEqZ0F23Fhf/view",
      skills: ["AWS", "Docker", "Kubernetes", "Linux", "Shell Scripting"],
      achievements: ["Hands-on AWS Projects", "Container Orchestration", "DevOps Best Practices"]
    },
    {
      title: "Frontend Developer", 
      company: "Certify Technology",
      period: "Apr 2025 – May 2025",
      description: "Developed a real-time feedback form using React.js, reducing response time by 40%. Optimized state management, reducing unnecessary re-renders and improving app performance.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          <path d="M12 7.5L7.5 5.25 12 3l4.5 2.25L12 7.5z"/>
        </svg>
      ),
      gradient: "from-blue-500 to-cyan-500",
      link: "https://drive.google.com/file/d/13N-CCJzmx8toPIPpPBaH6sh20Zclj_WQ/view",
      skills: ["React.js", "JavaScript", "State Management", "Performance Optimization"],
      achievements: ["40% Response Time Reduction", "Optimized Re-renders", "Enhanced UX"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional journey through internships and hands-on experience
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              {/* Enhanced Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${exp.gradient} rounded-3xl blur-xl opacity-20 group-hover:opacity-50 transition duration-700`}></div>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              {/* Professional Card */}
              <div className="relative bg-gradient-to-br from-gray-900/95 via-gray-800/90 to-gray-900/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/30 group-hover:border-gray-500/50 transition-all duration-500 h-full shadow-2xl group-hover:shadow-3xl">
                {/* Header */}
                <div className="flex items-start mb-6">
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-r ${exp.gradient} rounded-xl flex items-center justify-center text-2xl mr-4 shadow-lg flex-shrink-0`}
                    animate={{ 
                      scale: hoveredCard === index ? 1.1 : 1,
                      rotate: hoveredCard === index ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {typeof exp.icon === 'string' ? exp.icon : exp.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-purple-400 font-medium mb-1">{exp.company}</p>
                    <p className="text-gray-400 text-sm">{exp.period}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">{exp.description}</p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-sm">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skillIndex}
                        className="px-3 py-1 bg-white/10 text-white text-xs rounded-full border border-white/20 hover:border-white/40 transition-colors duration-200"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + skillIndex * 0.05 + 0.3 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-sm">Key Achievements:</h4>
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <motion.div
                        key={achIndex}
                        className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + achIndex * 0.05 + 0.4 }}
                      >
                        <div className={`w-2 h-2 bg-gradient-to-r ${exp.gradient} rounded-full mr-3 flex-shrink-0`}></div>
                        <span className="text-sm">{achievement}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Enhanced Certificate Button */}
                {exp.link && (
                  <motion.div
                    className="relative group/btn"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 + 0.6 }}
                  >
                    {/* Button Glow Effect */}
                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${exp.gradient} rounded-2xl blur opacity-30 group-hover/btn:opacity-60 transition duration-300`}></div>
                    
                    <motion.a 
                      href={exp.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`relative inline-flex items-center px-8 py-4 bg-gradient-to-r ${exp.gradient} text-white font-bold rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 group-hover/btn:shadow-xl`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated Background Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
                      
                      {/* Certificate Icon */}
                      <motion.div
                        className="mr-3 relative z-10"
                        animate={{ 
                          rotate: hoveredCard === index ? [0, -10, 10, 0] : 0,
                          scale: hoveredCard === index ? 1.1 : 1
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </motion.div>
                      
                      {/* Button Text */}
                      <span className="relative z-10 text-sm font-bold tracking-wide">View Certificate</span>
                      
                      {/* Animated Arrow */}
                      <motion.div
                        className="ml-3 relative z-10"
                        animate={{ 
                          x: hoveredCard === index ? [0, 3, 0] : 0,
                          rotate: hoveredCard === index ? 360 : 0
                        }}
                        transition={{ 
                          x: { duration: 0.3, repeat: hoveredCard === index ? Infinity : 0, repeatType: "reverse" },
                          rotate: { duration: 0.6 }
                        }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </motion.div>
                      
                      {/* Sparkle Effects */}
                      <motion.div
                        className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full"
                        animate={{ 
                          scale: hoveredCard === index ? [0, 1, 0] : 0,
                          opacity: hoveredCard === index ? [0, 1, 0] : 0
                        }}
                        transition={{ duration: 1, repeat: hoveredCard === index ? Infinity : 0, delay: 0.2 }}
                      ></motion.div>
                      <motion.div
                        className="absolute bottom-1 left-1 w-1 h-1 bg-white rounded-full"
                        animate={{ 
                          scale: hoveredCard === index ? [0, 1, 0] : 0,
                          opacity: hoveredCard === index ? [0, 1, 0] : 0
                        }}
                        transition={{ duration: 1, repeat: hoveredCard === index ? Infinity : 0, delay: 0.5 }}
                      ></motion.div>
                    </motion.a>
                  </motion.div>
                )}

                {/* Enhanced Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-3xl rounded-tr-2xl overflow-hidden">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-bl ${exp.gradient} opacity-20`}
                    animate={{ rotate: hoveredCard === index ? 360 : 0 }}
                    transition={{ duration: 2, ease: "linear" }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline Connector */}
        <motion.div
          className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-32 bg-gradient-to-b from-purple-500/50 to-blue-500/50"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        ></motion.div>
      </div>
    </section>
  );
};

export default Experience;