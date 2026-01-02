"use client";
import { ProjectsData } from "@/app/lib/data";
import ProjectCard from "@/app/ui/projects/ProjectCard";
import {motion} from 'framer-motion';

export default function Projects() {
  return (
   <div>
    <motion.h1
      initial={{opacity:0, y:-20}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.6}}
      className="text-5xl md:text-7xl text-center font-bold text-[var(--accent)] mt-8 md:mt-2 mb-6"
    >
      My projects
    </motion.h1>
    <div className="md:flex md:justify-around">
      {
        ProjectsData.map(project => (
          <ProjectCard key={project.id} project={project}/>
        ))
      }
    </div>
   </div>
  );
}
