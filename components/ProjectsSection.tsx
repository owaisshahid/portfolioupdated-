
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import type { Project } from '../types';
import { ExternalLinkIcon } from './Icons';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const SectionDivider: React.FC = () => (
  <div className="w-full flex justify-center my-16">
    <div className="w-24 h-px bg-cyan-500/50" style={{ boxShadow: '0 0 10px 1px rgba(6, 182, 212, 0.5)' }}></div>
  </div>
);


const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 container mx-auto">
      <SectionDivider />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center text-white mb-12">My Projects</h2>
      </motion.div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {PROJECTS.map((project: Project) => (
          <motion.div key={project.id} variants={cardVariants} className="transform-style-3d">
            <motion.div
              className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700/50 h-full flex flex-col"
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                boxShadow: "0px 20px 40px rgba(6, 182, 212, 0.3)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <ExternalLinkIcon />
                </a>
              </div>
              <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="bg-cyan-900/50 text-cyan-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;