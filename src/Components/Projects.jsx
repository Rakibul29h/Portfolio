"use client"
import { motion } from "motion/react"
import { Code2, ExternalLink, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";
import React from 'react';
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Local Chef Bazaar",
    image:"/Assets/localchef.png",
    description:
      "A full-stack marketplace platform where users can discover and order homemade food from local chefs. Includes authentication, role-based dashboards, order management, and real-time updates.",
    tech: ["React", "Firebase", "Node.js", "MongoDB"],
    github: "https://github.com/Rakibul29h/LocalChefBazaar_client",
    live: "https://localchefbazaar-b1365.web.app/", 
  },
  {
    id: 2,
    title: "Habit Tracker",
     image:"/Assets/habitTracker.png",
    description:
      "A productivity-focused habit tracking app that helps users build consistency through daily tracking, streak monitoring, and intuitive UI. Designed for simplicity and performance.",
    tech: ["React", "Tailwind CSS", "Local Storage"],
    github: "https://github.com/Rakibul29h/Habbit_Tracker_Client",
    live: "https://habit-tracker-584de.web.app",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionHeading title="Featured Work" subtitle="Selected Projects" />

      <div className="grid gap-20">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group grid md:grid-cols-2 gap-12 items-center"
          >
           
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-linear-to-br from-indigo-500/10 to-fuchsia-500/10 border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:scale-110 transition-transform duration-700">
                <Image
                    height={300}
                    width={500}
                    src={project.image}
                    alt={project.description}
                >

                </Image>
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-6">
                <a
                  href={project.live}
                  target="_blank"
                  className="flex items-center gap-2 text-sm font-semibold hover:text-indigo-400 transition-colors uppercase tracking-wider"
                >
                  Live Demo <ExternalLink size={16} />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 text-sm font-semibold hover:text-indigo-400 transition-colors uppercase tracking-wider"
                >
                  Source Code 
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;