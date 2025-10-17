"use client";
import { ProjectsData } from "@/app/lib/data";
import ProjectCard from "@/app/ui/projects/ProjectCard";


export default function Projects() {
  return (
   <>

    {
      ProjectsData.map(project => (
        <ProjectCard key={project.id} project={project}/>
      ))
    }
   </>
  );
}
