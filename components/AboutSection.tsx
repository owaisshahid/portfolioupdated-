import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants';
import type { Experience } from '../types';

const SectionDivider: React.FC = () => (
  <div className="w-full flex justify-center my-16">
    <div className="w-24 h-px bg-cyan-500/50" style={{ boxShadow: '0 0 10px 1px rgba(6, 182, 212, 0.5)' }}></div>
  </div>
);

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 container mx-auto">
      <SectionDivider />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center text-white mb-4">About Me</h2>
        <p className="max-w-3xl mx-auto text-center text-gray-400 mb-16">
         I am a passionate Full Stack Developer with 2 years of hands-on experience in building scalable, user-friendly applications using technologies like React/Next.js, Tailwind CSS, Node.js, Express, and MongoDB/SQL. Over time, I’ve transitioned into my current role as a Project Manager, where I lead development teams, manage project lifecycles, and ensure the delivery of high-quality solutions that balance both technical excellence and business needs. Combining my technical background with strong leadership and problem-solving skills, I thrive on creating seamless digital experiences while fostering collaboration, innovation, and continuous growth.
        </p>
      </motion.div>

      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-1/2 w-0.5 h-full bg-gray-700 transform -translate-x-1/2"></div>
        {EXPERIENCE.map((item: Experience, index: number) => (
          <motion.div
            key={item.id}
            className="mb-12 flex items-center w-full"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
              <div className="p-4 bg-gray-800/50 rounded-lg shadow-md border border-gray-700/50">
                <p className="text-sm text-cyan-400">{item.date}</p>
                <h3 className="text-lg font-bold text-white">{item.role}</h3>
                <p className="text-md text-gray-300 mb-2">{item.company}</p>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2">
               <motion.div
                className="w-4 h-4 bg-cyan-500 rounded-full border-4 border-black"
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 0px rgba(6, 182, 212, 0.4)",
                    "0 0 10px rgba(6, 182, 212, 0.8)",
                    "0 0 0px rgba(6, 182, 212, 0.4)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;