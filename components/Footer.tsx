import React from 'react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/50 border-t border-gray-800 py-8">
      <div className="container mx-auto px-6 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <TwitterIcon />
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <GitHubIcon />
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <LinkedInIcon />
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} Owais Shahid. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;