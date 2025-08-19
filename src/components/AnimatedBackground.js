import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedBackground = () => {
  const { isDark } = useTheme();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* 3D Hexagonal Grid */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`hex-${i}`}
            className={`absolute w-32 h-32 ${isDark ? 'border border-purple-500/20' : 'border border-blue-500/20'}`}
            style={{
              left: `${(i % 4) * 25}%`,
              top: `${Math.floor(i / 4) * 33}%`,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* 3D Cube Wireframes */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`cube-${i}`}
          className="absolute"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 8}%`,
            transform: 'perspective(1000px) rotateX(45deg) rotateY(45deg)',
          }}
          animate={{
            rotateX: [45, 90, 45],
            rotateY: [45, 135, 45],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i,
          }}
        >
          <div className={`w-16 h-16 border-2 ${isDark ? 'border-cyan-400/30' : 'border-indigo-500/30'} relative`}>
            <div className={`absolute inset-0 w-16 h-16 border-2 ${isDark ? 'border-pink-400/30' : 'border-purple-500/30'} transform translate-x-4 translate-y-4`}></div>
          </div>
        </motion.div>
      ))}

      {/* 3D Network Connections */}
      <svg className="absolute inset-0 w-full h-full">
        {[...Array(8)].map((_, i) => (
          <motion.line
            key={`connection-${i}`}
            x1={`${(i % 4) * 25 + 10}%`}
            y1={`${Math.floor(i / 4) * 50 + 20}%`}
            x2={`${((i + 1) % 4) * 25 + 10}%`}
            y2={`${Math.floor((i + 1) / 4) * 50 + 20}%`}
            stroke={isDark ? 'rgba(168, 85, 247, 0.3)' : 'rgba(59, 130, 246, 0.3)'}
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </svg>

      {/* 3D Sphere Wireframes */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`sphere-${i}`}
          className="absolute"
          style={{
            left: `${25 + i * 25}%`,
            top: `${40 + i * 10}%`,
          }}
        >
          {[...Array(4)].map((_, j) => (
            <motion.div
              key={`ring-${j}`}
              className={`absolute w-20 h-20 rounded-full border ${isDark ? 'border-purple-400/20' : 'border-blue-400/20'}`}
              style={{
                transform: `rotateX(${j * 45}deg) rotateY(${j * 45}deg)`,
              }}
              animate={{
                rotateX: [j * 45, j * 45 + 360],
                rotateY: [j * 45, j * 45 + 360],
              }}
              transition={{
                duration: 20 + j * 2,
                repeat: Infinity,
                ease: "linear",
                delay: i + j * 0.5,
              }}
            />
          ))}
        </motion.div>
      ))}

      {/* 3D Torus Rings */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={`torus-${i}`}
          className="absolute"
          style={{
            left: `${30 + i * 40}%`,
            top: `${50 + i * 10}%`,
            transform: 'perspective(1000px) rotateX(75deg)',
          }}
        >
          <motion.div
            className={`w-24 h-24 rounded-full border-4 ${isDark ? 'border-purple-500/40' : 'border-blue-500/40'}`}
            animate={{
              rotateZ: [0, 360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 18 + i * 4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 3,
            }}
          />
        </motion.div>
      ))}

      {/* Floating Geometric Shapes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`geo-${i}`}
          className={`absolute ${isDark ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10' : 'bg-gradient-to-r from-blue-500/10 to-purple-500/10'} backdrop-blur-sm`}
          style={{
            width: `${60 + i * 20}px`,
            height: `${60 + i * 20}px`,
            left: `${10 + i * 15}%`,
            top: `${20 + i * 10}%`,
            borderRadius: i % 2 === 0 ? '50%' : '20%',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;