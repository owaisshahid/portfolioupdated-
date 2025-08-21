
import type { NavLink, Project, Experience } from './types';

export const NAV_LINKS: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description: 'Developed a fully functional eCommerce platform using Next.js, featuring a responsive design and intuitive user interface to enhance accessibility and user experience across all devices. ',
    tech:  ['React, Next'],
    link: '#',
  },
  {
    id: 2,
    title: 'Website for EMS PVT LTD ',
    description: 'Developed a fully functional corporate website for Electrical Master Switchgear (PVT) LTD using Next.js, providing a comprehensive showcase of the company’s products, services, and organizational details with a focus on clarity, scalability, and user experience.',
    tech:  ['React, Next'],
    link: '#',
  },
  {
    id: 3,
    title: 'Cognode',
    description: 'Developed a fully functional website for Startup Cognode using Next.js, showcasing the company’s services, vision, and key details with a modern and scalable design.',
    tech: ['React, Next'],
    link: '#',
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    date: 'May 2025 - Present',
    role: 'Software Project Manager',
    company: 'Worktech',
    description: 'Managed project tasks, tracked progress, handled documentation, and kept the team connected to stay aligned with goals and deadlines. Built strong project management skills in planning, risk management, and stakeholder communication, and gained practical experience using tools and methods to ensure projects were delivered successfully.',
  },
  {
    id: 2,
    date: 'Sep 2024 - Mar 2025',
    role: 'Project Manager',
    company: 'Interact',
    description: 'Coordinated project activities, tracked progress, managed documentation, and facilitated team communication to ensure alignment with project goals and timelines.',
  },
  {
    id: 3,
    date: 'June 2024 - Sep 2025',
    role: 'Full Stack Developer',
    company: 'ICT Training Institute',
    description: 'Designed and developed a comprehensive web application, focusing on frontend development using Next.js to build responsive and dynamic user interfaces.',
  },
];
