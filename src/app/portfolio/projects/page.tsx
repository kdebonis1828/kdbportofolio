"use client";
import { ProjectsData } from "@/app/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaGraduationCap,
} from "react-icons/fa";
import { useRef } from "react";

export default function Projects() {
  // Find MedCare as the featured project, others as secondary
  const medcareProject = ProjectsData.find((p) => p.id === 3);
  const otherProjects = ProjectsData.filter((p) => p.id !== 3);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="min-h-screen bg-transparent py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      ref={containerRef}
    >
      {/* Background glowing effects for premium feel */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--buttons)]/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-24"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--buttons)] mb-6 leading-normal tracking-tight">
          Engineering Portfolio
        </h1>
        <p className="text-xl text-[var(--text)]/80 max-w-2xl mx-auto font-light">
          Showcasing enterprise-grade applications and full-stack solutions
          built with modern web technologies.
        </p>
      </motion.div>

      {/* Featured Project: MedCare */}
      {medcareProject && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-7xl mx-auto mb-40 relative z-10"
        >
          <div className="relative group rounded-3xl overflow-hidden border border-[var(--buttons)]/30 bg-[var(--secondary)]/40 backdrop-blur-md shadow-[0_0_40px_-10px_var(--buttons)] hover:shadow-[0_0_60px_-15px_var(--buttons)] transition-all duration-700">
            {/* Top gradient border highlight */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--accent)] via-[var(--buttons)] to-[var(--accent)] opacity-80" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Content side */}
              <div className="lg:col-span-6 p-8 md:p-12 lg:p-16 flex flex-col justify-center order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] shadow-[0_0_15px_var(--accent)]">
                    <FaStar className="text-xl" />
                  </div>
                  <span className="uppercase tracking-widest text-sm font-bold text-[var(--accent)]">
                    Featured Flagship Project
                  </span>
                </motion.div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text)] mb-6 leading-tight">
                  {medcareProject.title}
                </h2>

                <p className="text-lg md:text-xl text-[var(--text)]/80 mb-8 leading-relaxed font-light">
                  {medcareProject.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {[
                    "Next.js 16",
                    "TypeScript",
                    "Tailwind CSS",
                    "Prisma",
                    "PostgreSQL",
                    "SSR",
                  ].map((tech, i) => (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      key={tech}
                      className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--background)]/80 text-[var(--text)] border border-white/10 hover:border-[var(--buttons)]/50 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 mt-auto">
                  <motion.a
                    href={medcareProject.liveDemoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-gradient-to-r from-[var(--buttons)] to-[var(--accent)] text-white font-bold text-lg px-8 py-4 rounded-xl shadow-[0_0_20px_var(--buttons)] hover:shadow-[0_0_30px_var(--accent)] transition-all duration-300"
                  >
                    <FaExternalLinkAlt />
                    <span>View Live Platform</span>
                  </motion.a>

                  <motion.a
                    href={medcareProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 border border-white/20 bg-black/20 backdrop-blur-sm text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                  >
                    <FaGithub className="text-xl" />
                    <span>Source Code</span>
                  </motion.a>
                </div>
              </div>

              {/* Image side */}
              <div className="lg:col-span-6 relative h-72 md:h-96 lg:h-auto overflow-hidden order-1 lg:order-2 bg-black/50">
                <Image
                  src={medcareProject.image}
                  alt={medcareProject.title}
                  fill
                  className="object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[var(--secondary)]/90 via-transparent to-transparent opacity-80" />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Timeline Section for Other Projects */}
      <div className="max-w-5xl mx-auto relative z-10 pt-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex flex-col items-center justify-center gap-4 mb-4"
          >
            <div className="w-16 h-16 rounded-full bg-[var(--secondary)] flex items-center justify-center border border-[var(--buttons)]/30">
              <FaGraduationCap className="text-3xl text-[var(--text)]" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
              Foundational & Academic Projects
            </h3>
            <p className="text-[var(--text)]/60 text-lg md:text-xl font-light">
              The building blocks of my engineering journey
            </p>
          </motion.div>
        </div>

        {/* The central vertical line (Desktop) */}
        <div className="absolute left-8 md:left-1/2 top-[240px] bottom-0 w-1 bg-gradient-to-b from-[var(--buttons)] via-[var(--buttons)]/30 to-transparent md:-translate-x-1/2 rounded-full hidden md:block" />

        {/* Mobile vertical line */}
        <div className="absolute left-[39px] top-[240px] bottom-0 w-1 bg-gradient-to-b from-[var(--buttons)] via-[var(--buttons)]/30 to-transparent rounded-full md:hidden" />

        <div className="space-y-24 md:space-y-32 relative">
          {otherProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex w-full relative ${isEven ? "md:justify-start" : "md:justify-end"}`}
              >
                {/* Timeline Dot (Desktop & Mobile) */}
                <div
                  className={`absolute left-8 md:left-1/2 w-6 h-6 rounded-full bg-[var(--secondary)] border-4 border-[var(--buttons)] shadow-[0_0_15px_var(--buttons)] md:-translate-x-1/2 flex items-center justify-center z-20`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>

                {/* Unified Card */}
                <div className={`w-full pl-20 pr-4 md:w-[45%] md:px-0`}>
                  <div className="group relative bg-[var(--secondary)]/20 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden hover:bg-[var(--secondary)]/40 hover:border-white/10 shadow-lg hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all duration-300">
                    {/* Image Header */}
                    <div className="relative h-48 md:h-56 w-full overflow-hidden bg-black/40 border-b border-white/5">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-contain object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--secondary)]/90 via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Content Body */}
                    <div className="p-6 md:p-8">
                      <h4 className="text-2xl font-bold text-[var(--text)] mb-3 group-hover:text-[var(--buttons)] transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-[var(--text)]/70 mb-6 text-base leading-relaxed font-light">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-6 justify-start">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--text)]/80 hover:text-[var(--buttons)] transition-colors flex items-center gap-2 text-sm font-semibold uppercase tracking-wider"
                        >
                          <FaGithub className="text-lg" /> Code
                        </a>
                        <a
                          href={project.liveDemoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--buttons)] hover:text-[var(--accent)] transition-colors flex items-center gap-2 text-sm font-semibold uppercase tracking-wider"
                        >
                          <FaExternalLinkAlt className="text-sm" /> Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
