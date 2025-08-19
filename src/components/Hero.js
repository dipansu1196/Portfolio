import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0b2e] via-[#2d1b69] to-[#4c1d95]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.p 
              className="text-lg text-gray-300 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hello! I am <span className="text-purple-400 font-semibold">Dipansu</span>
            </motion.p>
            
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              
            </motion.h1>
            
            <motion.h2 
              className="text-2xl md:text-4xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-purple-400 border-2 border-purple-400 px-6 py-3 rounded-full whitespace-nowrap">DevOps Full Stack Engineer</span>
            </motion.h2>
            
            <motion.h2 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              
            </motion.h2>
            
            <motion.div 
              className="text-gray-300 text-lg mb-8 max-w-lg space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p>
                Passionate about building scalable web applications and automating deployment pipelines. 
                Experienced in cloud infrastructure, containerization, and modern web technologies.
              </p>
              <p className="text-purple-300 whitespace-nowrap">
                <span className="font-semibold">460+ LeetCode problems solved</span> • 
                <span className="font-semibold">AWS Certified</span> • 
                <span className="font-semibold">Open Source Contributor</span>
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white font-semibold rounded-lg transition-colors"
              >
                View Projects
              </a>
              <a
                href="https://drive.google.com/file/d/1wjYWxFHLDYiK-uLNt1D4zgFDEDR0_k3P/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
              >
                Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Right side - Professional Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative group">
              {/* Photo container */}
              <div className="w-80 h-80 md:w-96 md:h-96 relative">
                {/* Animated gradient background */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-2xl opacity-30"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                ></motion.div>
                
                {/* Photo frame with gradient border */}
                <div className="relative z-10 w-full h-full p-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full">
                  <div className="w-full h-full bg-gray-900 rounded-full p-3 overflow-hidden">
                    <motion.img
                      src={require('../assets/images/my_photo-photoaidcom-cropped.jpg')}
                      alt="Dipansu - DevOps Full Stack Engineer"
                      className="w-full h-full object-cover rounded-full filter brightness-110 contrast-110 hover:scale-105 transition-transform duration-500"
                      whileHover={{ scale: 1.05 }}
                    />
                  </div>
                </div>
                

              </div>
              

            </div>
          </motion.div>
        </div>
        
        {/* Bottom section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-3xl md:text-5xl font-bold mb-4">
            Building the <span className="gradient-text">Future of Web</span>
          </h3>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Specializing in <span className="text-blue-400 font-semibold">Full Stack Development</span> and <span className="text-orange-400 font-semibold">DevOps Engineering</span>
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <a
              href="#about"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
            >
              Learn More About Me
              <span className="ml-2">→</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;