import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const [hoveredCert, setHoveredCert] = useState(null);

  const certifications = [
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      issuer: "Amazon Web Services",
      date: "2024",
      description: "Comprehensive foundation in cloud computing concepts, AWS core services, security, architecture, pricing, and support.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.5 9.51a4.22 4.22 0 0 0-1.91-1.34A5.77 5.77 0 0 0 11 2a4.72 4.72 0 0 0-4.5 4.51c0 .28.02.56.07.83A3.5 3.5 0 0 0 3.5 11a3.5 3.5 0 0 0 3.5 3.5h11.5a2.5 2.5 0 0 0 0-5Z"/>
        </svg>
      ),
      gradient: "from-orange-500 to-yellow-500",
      link: "https://www.credly.com/badges/88317c7f-f164-4e79-b7a2-7ea44e52c5c8/linked_in_profile",
      skills: ["AWS", "Cloud Computing", "EC2", "S3", "IAM", "VPC"]
    },
    {
      title: "Certificate of Participation – INNOTECH KIET",
      issuer: "KIET Group of Institutions",
      date: "2024",
      description: "Participated in innovative technology event showcasing cutting-edge solutions and technical expertise.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 4V2a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2h4a1 1 0 0 1 1 1v3a3 3 0 0 1-3 3h-.78l-.73 7.3A1 1 0 0 1 16.5 19h-9a1 1 0 0 1-1-.7L5.78 11H5a3 3 0 0 1-3-3V5a1 1 0 0 1 1-1h4ZM9 3v1h6V3H9Zm10 5H5v1a1 1 0 0 0 1 1h1.22l.73 7h7.1l.73-7H17a1 1 0 0 0 1-1V8Z"/>
        </svg>
      ),
      gradient: "from-purple-500 to-pink-500",
      link: "https://www.pdffiller.com/jsfiller-desk14/?traceparent=00-8193d139683d0993d23decb674b7ebbe-58ba1995ba0d01a9-00&flat_pdf_quality=high&isShareViaLink=1&requestHash=413873297cb857a0909eb6ab2230228af1b5fe56e34526e51b4186c09a00251a&lang=en&projectId=1833944856&richTextFormatting=true&jsf-page-rearrange-v2=true&jsf-redesign-full=true&isSkipEditorLoadFrequency=true&jsf-probability-70=true&jsf-socket-io=true&jsf-simplified-modes-iteration-1=true&jsf-offline-mode=false&jsf-heading-bold=true&acc-share-button-in-editor=false&jsf-all-tools-tab=false&jsf-all-tools-tab-branch-b=false&jsf-editor-pdfjs-five=true&jsf-context-menu-to-right-panel=false&jsf-context-menu-to-right-panel-branch-b=false&jsf-disable-autosave=true&myd-esign-tab-in-editor=false&routeId=d3df4dd8752fea614a2a283cfe224a3f#e1a0e43166f542db84d50511fcc68cb2",
      skills: ["Innovation", "Technology", "Problem Solving", "Presentation"]
    },
    {
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      date: "2024",
      description: "Demonstrated expertise in API development, testing, and documentation using Postman platform.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      gradient: "from-blue-500 to-cyan-500",
      link: "https://www.pdffiller.com/jsfiller-desk14/?traceparent=00-8e2ab9f955e7c4de2ec4f3166f2eb042-09d3d333b7ce5dcf-00&flat_pdf_quality=high&isShareViaLink=1&requestHash=a41d7147941299a5d5f4339ae2f8e16c5c01be0ec8e7bbd99b0c5499968a1f91&lang=en&projectId=1833941384&richTextFormatting=true&jsf-page-rearrange-v2=true&jsf-redesign-full=true&isSkipEditorLoadFrequency=true&jsf-probability-70=true&jsf-socket-io=true&jsf-simplified-modes-iteration-1=true&jsf-offline-mode=false&jsf-heading-bold=true&acc-share-button-in-editor=false&jsf-all-tools-tab=false&jsf-all-tools-tab-branch-b=false&jsf-editor-pdfjs-five=true&jsf-context-menu-to-right-panel=false&jsf-context-menu-to-right-panel-branch-b=false&jsf-disable-autosave=true&myd-esign-tab-in-editor=false&routeId=645f2f25a5eb3f38b5e31cd94d0a995d#693c41efe7f14d3ea6e3627fe2c7ae9c",
      skills: ["API Testing", "REST APIs", "Postman", "API Documentation"]
    },
    {
      title: "National Cadet Corps - B & C Certificate",
      issuer: "National Cadet Corps",
      date: "2023",
      description: "Leadership training and character development through disciplined military-style training and community service.",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 7a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 1.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM7.5 1L9 5.5l4.5-1.5L12 8.5 16.5 7 15 2.5 10.5 4 7.5 1z"/>
        </svg>
      ),
      gradient: "from-green-500 to-emerald-500",
      link: "https://www.pdffiller.com/jsfiller-desk14/?traceparent=00-304a57da89127ff19c753a32452a3142-00590cf495f1e6f5-00&flat_pdf_quality=high&isShareViaLink=1&requestHash=ff1945f9a78836e3fc8f82760f34b9ae83e2b82748eda39b7b9e6d10050f303a&lang=en&projectId=1833947776&richTextFormatting=true&jsf-page-rearrange-v2=true&jsf-redesign-full=true&isSkipEditorLoadFrequency=true&jsf-probability-70=true&jsf-socket-io=true&jsf-simplified-modes-iteration-1=true&jsf-offline-mode=false&jsf-heading-bold=true&acc-share-button-in-editor=false&jsf-all-tools-tab=false&jsf-all-tools-tab-branch-b=false&jsf-editor-pdfjs-five=true&jsf-context-menu-to-right-panel=false&jsf-context-menu-to-right-panel-branch-b=false&jsf-disable-autosave=true&myd-esign-tab-in-editor=false&routeId=f4b14e41a70b9acd30c02b84b96f9dae#faea5d6e1d8c415da0a4e92147ee44c7",
      skills: ["Leadership", "Discipline", "Teamwork", "Community Service"]
    }
  ];

  return (
    <section id="certifications" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"></div>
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
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional certifications and achievements that validate my technical expertise
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredCert(index)}
              onHoverEnd={() => setHoveredCert(null)}
            >
              {/* Enhanced Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${cert.gradient} rounded-3xl blur-xl opacity-20 group-hover:opacity-50 transition duration-700`}></div>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              {/* Professional Card */}
              <div className="relative bg-gradient-to-br from-gray-900/95 via-gray-800/90 to-gray-900/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/30 group-hover:border-gray-500/50 transition-all duration-500 h-full shadow-2xl group-hover:shadow-3xl">
                {/* Header */}
                <div className="flex items-start mb-6">
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-r ${cert.gradient} rounded-xl flex items-center justify-center text-2xl mr-4 shadow-lg flex-shrink-0`}
                    animate={{ 
                      scale: hoveredCert === index ? 1.1 : 1,
                      rotate: hoveredCert === index ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {typeof cert.icon === 'string' ? cert.icon : cert.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                    <p className="text-purple-400 font-medium mb-1">{cert.issuer}</p>
                    <p className="text-gray-400 text-sm">{cert.date}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">{cert.description}</p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-sm">Skills Validated:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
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

                {/* Certificate Button */}
                {cert.link && (
                  <motion.div
                    className="relative group/btn"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.6 }}
                  >
                    {/* Button Glow Effect */}
                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.gradient} rounded-2xl blur opacity-30 group-hover/btn:opacity-60 transition duration-300`}></div>
                    
                    <motion.a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`relative inline-flex items-center px-8 py-4 bg-gradient-to-r ${cert.gradient} text-white font-bold rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 group-hover/btn:shadow-xl`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated Background Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
                      
                      {/* Certificate Icon */}
                      <motion.div
                        className="mr-3 relative z-10"
                        animate={{ 
                          rotate: hoveredCert === index ? [0, -10, 10, 0] : 0,
                          scale: hoveredCert === index ? 1.1 : 1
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
                          x: hoveredCert === index ? [0, 3, 0] : 0,
                          rotate: hoveredCert === index ? 360 : 0
                        }}
                        transition={{ 
                          x: { duration: 0.3, repeat: hoveredCert === index ? Infinity : 0, repeatType: "reverse" },
                          rotate: { duration: 0.6 }
                        }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </motion.div>
                    </motion.a>
                  </motion.div>
                )}

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-3xl rounded-tr-2xl overflow-hidden">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-bl ${cert.gradient} opacity-20`}
                    animate={{ rotate: hoveredCert === index ? 360 : 0 }}
                    transition={{ duration: 2, ease: "linear" }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;