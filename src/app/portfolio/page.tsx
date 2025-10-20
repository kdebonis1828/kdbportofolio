"use client";
import bgMain from '../../../public/bg-main.jpg';
import Image from "next/image";
import {motion} from "motion/react";
import { FaArrowAltCircleDown, FaChevronDown } from 'react-icons/fa';

export default function Home() {
    return (
    <div className="bg-[url('/bg-main.jpg')] bg-cover bg-center">
        <Image
            src={bgMain}
            alt="Main Background"
            fill
            style={{objectFit: "cover"}}
            priority
        />
        <div className='flex flex-col mt-12 justify-center relative z-10 ml-4'>
            <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 50 }}
                transition={{ duration: 2 }}
            >
            <h1 className='text-5xl font-bold'>Kevin <br /> De Bonis</h1>
            <h4 className='text-2xl'>Frontend Developer</h4>
            </motion.div>
            <div className='flex flex-col justify-center items-center space-y-5 mt-24'>
                <motion.button 
                    initial={{opacity: 0, y: 200}}
                    animate={{y: 0, opacity: 1}}
                    transition={{duration: 1.5}}
                    whileHover={{scale: 1.1}}
                    whileTap={{scale: 0.95}}                
                    className='text-3xl font-bold cursor-pointer border-4 border-[var(--accent)] rounded-2xl inline-block p-2 w-[176px]'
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
                    className='text-3xl font-bold border-4 border-[var(--accent)] rounded-2xl inline-block p-2  w-[176px]'
                >
                    <a download="KevinDeBonis_cv.pdf" href="/kevindb_cv.pdf">
                        Resume
                    </a>
                </motion.button>
                <motion.div
                    initial={{opacity: 0, y: 200}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 1.8}}
                    className='flex flex-col justify-center items-center sm:hidden'
                >
                    <h3 className='p-2 text-2xl'>Scroll to see more</h3>
                    <FaChevronDown className='animate-bounce text-4xl text-center mt-2 text-[var(--accent)]' />
                </motion.div>
            </div>
        </div>
    </div>)
}