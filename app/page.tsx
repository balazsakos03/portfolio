'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="h-screen w-full bg-[#0a0a0a] text-zinc-300 flex flex-col justify-between pb-8 overflow-hidden selection:bg-zinc-800 selection:text-white">
      
      {/* Navigation - Fentről úszik be */}
      <motion.nav 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full flex justify-between items-center py-6 px-8 md:px-16 max-w-7xl mx-auto flex-none z-20"
      >
        <div className="text-2xl font-bold tracking-widest text-white">
          ÁKOS<span className="text-zinc-600">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors duration-300">Home</Link>
          <Link href="#about" className="hover:text-white transition-colors duration-300">About</Link>
          <Link href="#portfolio" className="hover:text-white transition-colors duration-300">Portfolio</Link>
        </div>
        <Link 
          href="#contact" 
          className="border border-zinc-800 bg-zinc-900/40 px-5 py-2 text-sm rounded-md text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all duration-300"
        >
          Let's Talk
        </Link>
      </motion.nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-16 max-w-7xl mx-auto w-full gap-6 md:gap-12 min-h-0 my-auto">
        
        {/* Left Side: Content */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-7 z-10 my-auto">
          
          <motion.h2 
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 tracking-wide font-medium"
          >
            Hi, I'm Ákos
          </motion.h2>

          <motion.h1 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none"
          >
            SOFTWARE <br />
            <span className="text-zinc-500">DEVELOPER</span>
          </motion.h1>

          <motion.p 
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-zinc-400 max-w-xl leading-relaxed text-base md:text-lg"
          >
            I craft clean, high-performance web applications and software architectures with a strong focus on minimal design, seamless user experience, and robust code.
          </motion.p>
          
          {/* Action Buttons - Lentről finoman emelkednek be */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-3 justify-center md:justify-start"
          >
            <Link 
              href="#portfolio"
              className="bg-white text-black px-7 py-3 rounded-md text-base font-semibold hover:bg-zinc-200 transition-colors duration-300 shadow-lg shadow-white/5"
            >
              Projects &lt;/&gt;
            </Link>
            <Link 
              href="/resume.pdf"
              target="_blank"
              className="border border-zinc-800 bg-zinc-900/60 px-7 py-3 rounded-md text-base font-semibold text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors duration-300"
            >
              Resume ↗
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-7 pt-6 text-sm md:text-base font-medium text-zinc-500"
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:your-email@example.com" className="hover:text-white transition-colors">Email</a>
          </motion.div>
        </div>

        {/* Right Side: Portrait - Jobbról úszik be */}
        <motion.div 
          initial={{ x: 60, opacity: 0, scale: 0.95 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="flex-1 flex justify-center md:justify-end w-full my-auto"
        >
          <div className="relative w-[300px] sm:w-[380px] md:w-[440px] lg:w-[480px] aspect-[4/5] flex items-center justify-center">
            
            {/* The Image with Radial Mask */}
            <div className="relative w-full h-full [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_98%)]">
              <Image 
                src="/Akos_Portfolio.png" 
                alt="Ákos Portrait" 
                fill
                priority
                sizes="(max-width: 640px) 300px, (max-width: 768px) 380px, (max-width: 1024px) 440px, 480px"
                className="object-cover object-top select-none"
              />
            </div>

            {/* Edge Blending Overlays */}
            <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
          </div>
        </motion.div>

      </section>

    </main>
  );
}