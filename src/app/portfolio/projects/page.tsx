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
      className="text-5xl text-center font-bold text-[var(--buttons)] mt-8 mb-8"
    >
      My projects
    </motion.h1>
    {
      ProjectsData.map(project => (
        <ProjectCard key={project.id} project={project}/>
      ))
    }
   </div>
  );
}
