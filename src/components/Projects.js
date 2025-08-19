import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      title: "Daily Rozgaar",
      subtitle: "Job Portal Platform for Laborers & Technicians",
      period: "Dec 2024 - Feb 2025",
      description: "A comprehensive job portal platform that bridges the gap between skilled laborers/technicians and employers with location-based matching and real-time communication.",
      features: [
        "Dual registration system for workers and employers",
        "Location-based job matching with zip code filtering",
        "Real-time service request management"
      ],
      techStack: [
        "HTML5", "CSS3", "Bootstrap", "JavaScript", 
        "Node.js", "Express.js", "Supabase", "Vercel"
      ],
      impact: "60% reduction in job search time",
      liveDemo: "https://daily-rozgaar.vercel.app",
      github: "https://github.com/dipansu1196/DailyRozgaar",
      icon: "💼",
      gradient: "from-blue-500 to-cyan-500",
      category: "Full Stack Web Application",
      screenshot: "Screenshot 2025-08-19 011119.png",
      logo: "dailyrozgaar.png"
    },
    {
      title: "PashuCare",
      subtitle: "AI-Powered Veterinary Care Platform",
      period: "Oct 2024 - Dec 2024",
      description: "A comprehensive veterinary care platform for livestock and pet owners in India, providing easy access to veterinarians, emergency services, and AI-powered health monitoring with multi-language support.",
      features: [
        "AI-powered skin disease detection with 85% accuracy",
        "GPS-based veterinarian discovery system",
        "Voice-enabled search functionality for accessibility",
        "Multi-language support (Hindi/English)"
      ],
      techStack: [
        "HTML5", "CSS3", "JavaScript", "Node.js", 
        "PWA", "EmailJS API", "Geolocation API", "Web Speech API", "SQLite"
      ],
      impact: "Serving 5,000+ farmers, reducing emergency response time from hours to minutes",
      liveDemo: "https://pashu-care-chi.vercel.app/",
      github: "https://github.com/dipansu1196/PashuCare",
      icon: "🐄",
      gradient: "from-green-500 to-emerald-500",
      category: "AI-Powered Healthcare Platform",
      screenshot: "image.png",
      logo: "pashu_logo.jpg"
    },
    {
      title: "MovieFlixGpt",
      subtitle: "AI-Powered Movie Discovery Platform",
      period: "Mar 2025 - Apr 2025",
      description: "A Netflix-inspired streaming platform that combines modern web development with artificial intelligence, featuring real-time movie data and AI-powered search capabilities.",
      features: [
        "AI-powered search using OpenRouter API for natural language queries",
        "Real-time movie data from TMDB API with responsive carousels",
        "Personal watchlist with local storage persistence",
        "YouTube trailer integration and search history tracking"
      ],
      techStack: [
        "React 19", "Redux Toolkit", "Firebase", "Tailwind CSS", 
        "OpenRouter AI", "TMDB API", "YouTube API", "Vercel"
      ],
      impact: "Advanced React development with cutting-edge AI functionality",
      liveDemo: "https://movieflix-gpt-virid.vercel.app/",
      github: "https://github.com/dipansu1196/movieflix-gpt",
      icon: "🎬",
      gradient: "from-purple-500 to-pink-500",
      category: "AI-Powered Streaming Platform",
      screenshot: "movieflix.png",
      customLogo: true
    },
    {
      title: "FoodVilla",
      subtitle: "Modern Food Ordering Web Application",
      period: "2024",
      description: "A modern food-ordering web application built entirely with React.js, featuring restaurant listings, search functionality, and seamless order management with responsive design.",
      features: [
        "Browse variety of restaurants and cuisines",
        "Quick search functionality for restaurants and dishes",
        "Seamless cart and order management system",
        "Responsive design optimized for all devices"
      ],
      techStack: [
        "React.js", "Redux", "Tailwind CSS", "CORS Extension", "Vercel"
      ],
      impact: "Centralized state management with Redux for predictable and scalable app behavior",
      liveDemo: "https://food-villa-pearl.vercel.app/",
      github: "https://github.com/dipansu1196/FoodVilla",
      icon: "🍕",
      gradient: "from-orange-500 to-red-500",
      category: "Food Ordering Platform",
      screenshot: "foodvilla.png",
      logo: "https://png.pngtree.com/png-vector/20230217/ourmid/pngtree-food-logo-design-for-restaurant-and-business-png-image_6604922.png"
    }
  ];

  const upcomingProjects = [];

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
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
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Innovative solutions built with modern technologies to solve real-world problems
          </p>
        </motion.div>

        {/* Main Project */}
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group relative mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            onHoverStart={() => setHoveredProject(index)}
            onHoverEnd={() => setHoveredProject(null)}
          >
            <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-3xl blur-xl opacity-20 group-hover:opacity-50 transition duration-700`}></div>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
            
            <div className="relative bg-gradient-to-br from-gray-900/95 via-gray-800/90 to-gray-900/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/30 group-hover:border-gray-500/50 transition-all duration-500 shadow-2xl group-hover:shadow-3xl">
              
              {/* Project Layout: Left Content, Right Mockup */}
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                
                {/* Left: Project Content */}
                <div className="space-y-6">
                  {/* Project Header */}
                  <div className="flex items-start">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center text-2xl mr-4 shadow-lg flex-shrink-0`}
                      animate={{ 
                        scale: hoveredProject === index ? 1.1 : 1,
                        rotate: hoveredProject === index ? 5 : 0
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {project.customLogo && project.title === "MovieFlixGpt" ? (
                        <div className="text-white font-bold text-sm tracking-tight">
                          <span className="text-red-500">Movie</span>
                          <span className="text-white">Flix</span>
                          <span className="text-yellow-400">GPT</span>
                        </div>
                      ) : project.logo ? (
                        <img src={project.logo.startsWith('http') ? project.logo : require(`../assets/images/${project.logo}`)} alt={`${project.title} logo`} className="w-12 h-12 object-contain" />
                      ) : (
                        project.icon
                      )}
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                      <p className="text-purple-400 font-medium mb-1">{project.subtitle}</p>
                      <p className="text-gray-400 text-sm">{project.period}</p>
                      <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full mt-2">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed">{project.description}</p>

                  {/* Key Features */}
                  <div>
                    <h4 className="text-white font-semibold mb-3">Key Features</h4>
                    <div className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-start text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: featureIndex * 0.05 + 0.3 }}
                        >
                          <div className={`w-2 h-2 bg-gradient-to-r ${project.gradient} rounded-full mr-3 mt-2 flex-shrink-0`}></div>
                          <span className="text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-white font-semibold mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className="px-3 py-1 bg-white/10 text-white text-xs rounded-full border border-white/20 hover:border-white/40 transition-colors duration-200"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.03 + 0.4 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Impact & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-green-400 font-medium text-sm">{project.impact}</p>
                    <div className="flex space-x-4">
                      <motion.a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-sm shadow-lg hover:shadow-emerald-500/25"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live Demo
                      </motion.a>
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-gray-500 text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-lg hover:shadow-gray-500/25"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Right: Project Mockup */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {/* Browser Mockup */}
                  <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
                    {/* Browser Header */}
                    <div className="bg-gray-700 px-4 py-3 flex items-center space-x-2">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-600 rounded-md px-3 py-1 text-sm text-gray-300 ml-4">
                        daily-rozgaar.vercel.app
                      </div>
                    </div>
                    
                    {/* Website Screenshot */}
                    <div className="h-80 overflow-hidden">
                      {project.screenshot ? (
                        <img 
                          src={require(`../assets/images/${project.screenshot}`)}
                          alt={`${project.title} Homepage`}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-full flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-6xl mb-4">{project.icon}</div>
                            <div className="text-gray-600 font-semibold">{project.title}</div>
                            <div className="text-gray-500 text-sm">{project.category}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-3xl rounded-tr-3xl"></div>
            </div>
          </motion.div>
        ))}

        {/* Upcoming Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-white">More Projects Coming Soon</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4 }}
                whileHover={{ y: -5 }}
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300`}></div>
                <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center text-xl mr-4`}>
                      {project.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{project.title}</h4>
                      <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded-full">
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.slice(0, 3).map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-white/10 text-white text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 bg-white/10 text-gray-400 text-xs rounded-full">
                        +{project.techStack.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;