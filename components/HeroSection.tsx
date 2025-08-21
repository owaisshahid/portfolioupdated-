
import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center"
      >
        <motion.h1 
          variants={itemVariants} 
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
          style={{ textShadow: '0 0 15px rgba(6, 182, 212, 0.4)' }}
        >
          Muhammad Owais Shahid
        </motion.h1>
        <motion.p variants={itemVariants} className="mt-4 text-xl md:text-2xl text-cyan-400">
          Full Stack Developer
        </motion.p>
        <motion.p variants={itemVariants} className="mt-2 max-w-2xl text-gray-400">
          “Building seamless digital experiences from front to back, ensuring performance, scalability, and elegance at every layer.”
        </motion.p>
        <motion.div variants={itemVariants} className="mt-8">
          <motion.a
            href="#contact"
            className="px-8 py-3 bg-cyan-500 text-white font-bold rounded-full shadow-lg transition-transform duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px #06b6d4" }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 15px #06b6d4",
                "0 0 25px #06b6d4",
                "0 0 15px #06b6d4",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;