"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen text-[var(--text)] flex flex-col justify-center items-center md:justify-start px-6 py-20 md:py-12  md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="max-w-3xl text-center space-y-8"
      >
        {/* Title */}
        <div>
          <h1 className="text-5xl font-extrabold mb-2 text-[var(--buttons)]">
            About Me
          </h1>
          <p className="text-lg text-[var(--text)]/70">
            A bit about who I am and what drives me.
          </p>
        </div>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg leading-relaxed text-[var(--text)]"
        >
          I’m <span className="font-semibold text-[var(--buttons)]">Kevin De Bonis</span>, 
          a Frontend Engineer based in Germany. I architect and deliver scalable, 
          high-performance web applications using modern ecosystem tools like{" "}
          <span className="font-semibold">React</span>,{" "}
          <span className="font-semibold">TypeScript</span>, and{" "}
          <span className="font-semibold">TailwindCSS</span>. 
         </motion.p> 
        {/* What I do */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-[var(--buttons)]">
            What I do
          </h2>
          <p className="text-lg text-[var(--text)]">
            I engineer resilient, user-centric interfaces that prioritize responsiveness and 
            performance optimization. My approach relies on strict typing, modular architectures, 
            and accessibility standards, ensuring maintainable codebases that drive tangible 
            business value and seamless interactions.
          </p>
        </motion.div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-[var(--buttons)]">
            Tech I work with
          </h2>
          <div className="flex flex-wrap justify-center gap-3 text-[var(--text)]">
            {[
              "React.js",
              "TypeScript",
              "TailwindCSS",
              "Next.js",
              "Material UI",
              "Zustand",
              "Git",
              "Jest",
              "Github",
              "React Testing Library",
              "Shadcn UI"
            ].map((tech) => (
              <span
                key={tech}
                className="border border-[var(--buttons)] rounded-full px-4 py-1 text-sm hover:bg-[var(--buttons)] hover:text-white transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
