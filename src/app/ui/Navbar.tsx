"use client"
import Link from "next/link"
import { FaEnvelope, FaFile, FaHome, FaProjectDiagram, FaUserTie } from "react-icons/fa"


export const Navbar = () => {
  return (
    <>
    <div className="md:hidden flex  font-bold text-xl text-[var(--text)] h-[80px] m-auto justify-between w-full bg-[var(--secondary)] p-6 rounded-tr-3xl rounded-tl-3xl">
      <Link href="/portfolio">
        <FaHome className="text-3xl" />
      </Link>
      <Link href="/portfolio/projects">
        <FaProjectDiagram className="text-3xl" />
      </Link>
      <a href="">
        <FaFile className="text-3xl" />
      </a>
      <Link href="/portfolio/contact">
        <FaEnvelope className="text-3xl"/>
      </Link>
      <Link href="/portfolio/about">
          <FaUserTie className="text-3xl"/>     
      </Link>
    </div>

    <div className="hidden md:block">
        <Link href="/portfolio">
          Home
        </Link>
        <Link href="/portfolio/projects">
          Projects
        </Link>
        <a href="">
          Resume
        </a>
        <Link href="/portfolio/contact">
          Contact
        </Link>
        <Link href="/portfolio/about">
            About     
        </Link>
    </div>
    </>
  )
}


