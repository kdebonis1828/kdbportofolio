"use client";
import bgMain from '../../../public/bg-main.jpg';
import bgDesktop from '../../../public/bg-desktop.jpg';
import Image from "next/image";
import {motion} from "motion/react";
import { FaArrowAltCircleDown, FaChevronDown } from 'react-icons/fa';

export default function Home() {
    return (
    <div className="bg-cover bg-center">
        <Image
            src={bgDesktop}
            alt="Main Background"
            fill
            style={{objectFit: "cover"}}
            priority
            className='hidden md:block object-cover'
        />
        <Image
            src={bgMain}
            alt="Main Background"
            fill
            style={{objectFit: "cover"}}
            priority
            className='block md:hidden object-cover'
        />
        <div className='flex flex-col lg:mt-2 justify-center relative z-10 ml-5 lg:ml-12 mt-12'>
            <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 50 }}
                transition={{ duration: 2 }}
            >
            <h1 className='text-6xl lg:text-8xl font-extrabold'>Kevin <br /> <span className='text-6xl lg:text-8xl font-extrabold'>De Bonis</span> </h1>
            <h4 className='text-2xl ml-1 mt-1 lg:mt-5'>Frontend Developer</h4>
            </motion.div>
            <div className='flex flex-col lg:flex-row justify-center items-center space-y-5 lg:space-y-0 lg:justify-start  lg:space-x-5 mt-24'>
                <motion.button 
                    initial={{opacity: 0, y: 200}}
                    animate={{y: 0, opacity: 1}}
                    transition={{duration: 1.5}}
                    whileHover={{scale: 1.1}}
                    whileTap={{scale: 0.95}}                
                    className='text-3xl font-bold cursor-pointer border-4 border-[var(--accent)] rounded-2xl lg:rounded-full inline-block p-2 w-[176px]'
                >
                    <a target='_blank' href="https://github.com/sh3rlock7">
                        Github
                    </a>
                </motion.button>
                <motion.button
                    initial={{opacity: 0, y: 200}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 1.5}}
                    whileHover={{scale: 1.1}}
                    whileTap={{scale: 0.95}}
                    className='text-3xl font-bold border-4 border-[var(--accent)] rounded-2xl lg:rounded-full inline-block p-2  w-[176px]'
                >
                    <a download="KevinDeBonis_cv.pdf" href="/kevindb_cv.pdf">
                        Resume
                    </a>
                </motion.button>
                {/* <motion.div
                    initial={{opacity: 0, y: 200}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 1.8}}
                    className='flex flex-col justify-center items-center sm:hidden'
                >
                    <h3 className='p-2 text-2xl text-center'>Scroll to see more</h3>
                    <FaChevronDown className='animate-bounce text-4xl text-center mt-2 text-[var(--accent)]' />
                </motion.div> */}
            </div>
        </div>
    </div>)
}