import { Project } from "@/app/lib/definitions";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface Props {
  project: Project;
}

export const ProjectCard = ({ project }: Props) => {
  return (
    <div className="py-8 mt-8 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="relative max-w-md w-full h-[520px] bg-[var(--secondary)]/90 rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_30px_var(--buttons)] transition-all duration-300"
      >
        {/* Imagen */}
        <div className="relative h-[220px] overflow-hidden">
          <Image
            width={500}
            height={500}
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Contenido */}
        <div className="p-6 text-center flex flex-col h-[calc(520px-220px)]">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-2">
            {project.title}
          </h1>

          <p className="text-[var(--text)]/80 text-base mb-6 line-clamp-3">
            {project.description}
          </p>

          {/* Botones */}
          <div className="flex gap-4 justify-center mt-auto">
            <motion.a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 bg-[var(--buttons)] text-white font-semibold text-lg px-5 py-2 rounded-xl shadow-md hover:shadow-[0_0_10px_var(--buttons)] transition-all duration-300"
            >
              <FaGithub className="text-2xl group-hover:rotate-6 transition-transform duration-300" />
              <span>Code</span>
            </motion.a>

            <motion.a
              href={project.liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 border-2 border-[var(--buttons)] text-[var(--buttons)] font-semibold text-lg px-5 py-2 rounded-xl hover:bg-[var(--buttons)] hover:text-white transition-all duration-300"
            >
              <FaExternalLinkAlt className="text-xl group-hover:translate-x-1 transition-transform duration-300" />
              <span>Live</span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
