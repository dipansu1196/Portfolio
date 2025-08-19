import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const skillCategories = [
    {
      title: "Frontend",
      icon: "⚛️",
      gradient: "from-cyan-500 to-blue-500",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      gradient: "from-green-500 to-emerald-500",
      skills: ["Node.js", "Express.js", "RESTful APIs", "Authentication"]
    },
    {
      title: "Database",
      icon: "🗄️",
      gradient: "from-blue-600 to-indigo-600",
      skills: ["MongoDB", "MySQL", "Firebase", "Database Design"]
    },
    {
      title: "DevOps & Cloud",
      icon: "☁️",
      gradient: "from-orange-500 to-red-500",
      skills: ["AWS", "Docker", "Kubernetes", "Linux", "Shell Scripting"]
    },
    {
      title: "Development Tools",
      icon: "🛠️",
      gradient: "from-purple-500 to-pink-500",
      skills: ["Git", "GitHub", "VS Code", "Postman API", "npm/yarn"]
    },
    {
      title: "Hosting Platforms",
      icon: "🌐",
      gradient: "from-teal-500 to-cyan-500",
      skills: ["Vercel", "Netlify", "AWS EC2", "Firebase Hosting"]
    }
  ];

  const languages = [
    { name: "C++", level: 85, color: "from-blue-600 to-blue-700" },
    { name: "JavaScript", level: 90, color: "from-yellow-400 to-yellow-500" },
    { name: "Python", level: 70, color: "from-green-500 to-green-600" },
    { name: "SQL", level: 80, color: "from-indigo-500 to-indigo-600" }
  ];

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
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
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Modern technologies and tools I use to build exceptional digital experiences
          </p>
        </motion.div>

        {/* Programming Languages */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-white">Programming Languages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {languages.map((lang, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                  <div className="text-center">
                    <h4 className="text-white font-semibold mb-3">{lang.name}</h4>
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${lang.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      />
                    </div>
                    <span className="text-gray-400 text-sm">{lang.level}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredCategory(index)}
              onHoverEnd={() => setHoveredCategory(null)}
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.gradient} rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
              
              {/* Card */}
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-500 h-full">
                {/* Header */}
                <div className="flex items-center mb-6">
                  <motion.div
                    className={`w-12 h-12 bg-gradient-to-r ${category.gradient} rounded-xl flex items-center justify-center text-xl mr-4 shadow-lg`}
                    animate={{ 
                      scale: hoveredCategory === index ? 1.1 : 1,
                      rotate: hoveredCategory === index ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 + 0.3 }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${category.gradient} rounded-full mr-3 flex-shrink-0`}></div>
                      <span className="text-sm font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-2xl rounded-tr-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div
              className="group relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                <div className="text-3xl mb-2">🏆</div>
                <div className="text-2xl font-bold text-yellow-400 mb-1">460+</div>
                <div className="text-gray-400 text-sm">LeetCode Problems</div>
              </div>
            </motion.div>

            <motion.div
              className="group relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                <div className="text-3xl mb-2">☁️</div>
                <div className="text-2xl font-bold text-green-400 mb-1">AWS</div>
                <div className="text-gray-400 text-sm">Certified</div>
              </div>
            </motion.div>

            <motion.div
              className="group relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                <div className="text-3xl mb-2">🚀</div>
                <div className="text-2xl font-bold text-purple-400 mb-1">5+</div>
                <div className="text-gray-400 text-sm">Projects Deployed</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;