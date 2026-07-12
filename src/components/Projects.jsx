import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Online Food Ordering Application',
    description:
      'A full-stack food ordering platform built with Django, HTML, CSS, and MySQL for authentication, menu management, and order flow.',
    stack: ['Python', 'Django', 'MySQL', 'HTML/CSS'],
    link: 'https://github.com/Harika0606',
    tag: 'Full Stack',
  },
  {
    title: 'Movie Ticket Booking',
    description:
      'A responsive movie booking experience with seat selection, secure checkout flow, and smooth frontend interactions.',
    stack: ['React', 'Tailwind CSS', 'JavaScript', 'UI/UX'],
    link: 'https://github.com/Harika0606',
    tag: 'Frontend',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'A modern one-page portfolio designed to highlight projects, skills, and contact details with a refined visual identity.',
    stack: ['React', 'Vite', 'CSS', 'Framer Motion'],
    link: 'https://github.com/Harika0606',
    tag: 'Portfolio',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative w-full bg-[#f8f8f8] py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,42,42,0.10),_transparent_35%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10 md:mb-12"
        >
          <div className="mb-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#ff2a2a] bg-white border border-[#ff2a2a]/15 rounded-full px-3 py-1.5 shadow-sm">
              Featured Work
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-black tracking-tight mb-3">
            Projects I&apos;ve Built
          </h2>
          <p className="text-sm md:text-base text-black/70 max-w-2xl">
            Click any card to open the project details or GitHub profile for the work I&apos;ve created.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group block rounded-[24px] border border-black/10 bg-white p-5 shadow-[0_18px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_60px_rgba(255,42,42,0.16)] transition-all duration-300"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-[#ff2a2a]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff2a2a]">
                  {project.tag}
                </span>
                <span className="text-sm font-medium text-black/50 transition group-hover:text-[#ff2a2a]">
                  View ↗
                </span>
              </div>

              <div className="rounded-[18px] border border-black/5 bg-gradient-to-br from-[#111111] via-[#1b1b1b] to-[#ff2a2a] p-5 text-white">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-sm leading-6 text-white/80">{project.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/10 bg-black/5 px-3 py-1 text-xs font-medium text-black/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
