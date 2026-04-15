"use client"
import Link from "next/link"
import { FaEnvelope, FaHome, FaProjectDiagram, FaUserTie } from "react-icons/fa"


export const Navbar = () => {
  return (
    <>
    <div className="fixed bottom-0 left-0 sm:hidden z-50 flex items-center font-bold text-[var(--text)] h-[80px] text-center justify-around w-full bg-[var(--secondary)] px-5 rounded-tr-3xl rounded-tl-3xl border-t-2 border-[var(--accent)]/50 shadow-[0_-4px_15px_rgba(0,0,0,0.3)]">
      <Link href="/portfolio">
        <FaHome className="text-3xl mx-auto" />
        <span className="text-xs">Home</span>
      </Link>
      <Link href="/portfolio/projects">
        <FaProjectDiagram className="text-3xl mx-auto" />
        <span className="text-xs">Projects</span>
      </Link>
      <Link href="/portfolio/contact" >
        <FaEnvelope className="text-3xl mx-auto"/>
        <span className="text-xs">Contact</span>
      </Link>
      <Link href="/portfolio/about">
          <FaUserTie className="text-3xl mx-auto"/>  
        <span className="text-xs">About</span>
      </Link>
    </div>
    {/* Desktop Navbar */}
    <div className="hidden sm:flex space-x-10 mt-8 h-[80px] ml-10 z-10">
        <Link href="/portfolio" className="hover:text-[var(--accent)]">
          Home
        </Link>
        <Link href="/portfolio/projects" className="hover:text-[var(--accent)]">
          Projects
        </Link>
        <Link href="/portfolio/contact" className="hover:text-[var(--accent)]">
          Contact
        </Link>
        <Link href="/portfolio/about" className="hover:text-[var(--accent)]">
            About     
        </Link>
    </div>
    </>
  )
}


