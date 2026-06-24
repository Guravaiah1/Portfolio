import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  
  // Custom 4-point star SVG component for floating decorations
  const StarIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0 C12 7 7 12 0 12 C7 12 12 17 12 24 C12 17 17 12 24 12 C17 12 12 7 12 0 Z" />
    </svg>
  )

  return (
    <section id="about" className="relative bg-brand-red text-white py-32 overflow-hidden select-none">
      
      {/* Abstract floating black stars with soft pulse animations */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-12 left-10 md:left-24 text-black"
      >
        <StarIcon className="w-10 h-10" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.35, 0.15] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-36 right-16 text-black"
      >
        <StarIcon className="w-14 h-14" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black pointer-events-none"
      >
        <StarIcon className="w-8 h-8" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Suspended ID Badge */}
          <div className="lg:col-span-5 flex flex-col items-center relative pt-20">
            
            {/* Realistic black strap/lanyard coming down from the top */}
            <div className="absolute top-0 w-6 h-28 bg-black shadow-lg rounded-b-sm z-10" />
            
            {/* Lanyard metal clip holder */}
            <div className="absolute top-28 w-5 h-5 bg-neutral-600 border border-neutral-500 rounded-sm z-10 flex items-center justify-center">
              <div className="w-1.5 h-3 bg-neutral-800 rounded-sm" />
            </div>

            {/* Suspended Card Badge with Tilt */}
            <motion.div
              initial={{ rotate: -3, y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-[320px] bg-brand-gray border border-neutral-800 p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer text-left rotate-[-3deg]"
            >
              {/* Card top banner */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400">B.TECH CSE</span>
                <span className="text-[10px] font-mono tracking-widest text-brand-red font-bold">L-2026-CSE</span>
              </div>

              {/* Profile Image container */}
              <div className="w-full aspect-square rounded-lg overflow-hidden bg-neutral-800 border border-neutral-700">
                <img
                  src="/profile.jpg"
                  alt="Lokku Guravaiah Developer Profile"
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                  style={{ filter: 'saturate(1.25) contrast(1.05) brightness(1.02)' }}
                />
              </div>

              {/* Card details */}
              <div className="mt-4">
                <h3 className="text-xl font-bold uppercase tracking-tight text-white leading-tight">
                  L. GURAVAIAH
                </h3>
                <p className="text-xs font-mono text-neutral-400 mt-1">
                  Full Stack Developer
                </p>
                <div className="mt-4 flex items-center justify-between">
                  {/* barcode placeholder SVG */}
                  <svg className="w-2/3 h-8 text-neutral-500" viewBox="0 0 100 20" fill="currentColor">
                    <rect x="0" width="3" height="20" />
                    <rect x="5" width="1" height="20" />
                    <rect x="8" width="4" height="20" />
                    <rect x="14" width="2" height="20" />
                    <rect x="18" width="1" height="20" />
                    <rect x="20" width="3" height="20" />
                    <rect x="25" width="1" height="20" />
                    <rect x="28" width="2" height="20" />
                    <rect x="32" width="5" height="20" />
                    <rect x="39" width="1" height="20" />
                    <rect x="42" width="3" height="20" />
                    <rect x="47" width="2" height="20" />
                    <rect x="51" width="1" height="20" />
                    <rect x="54" width="4" height="20" />
                    <rect x="60" width="2" height="20" />
                    <rect x="64" width="1" height="20" />
                    <rect x="67" width="3" height="20" />
                    <rect x="72" width="1" height="20" />
                    <rect x="75" width="2" height="20" />
                    <rect x="79" width="4" height="20" />
                    <rect x="85" width="1" height="20" />
                    <rect x="88" width="3" height="20" />
                  </svg>
                  <span className="text-[9px] font-mono text-neutral-500 text-right leading-none block">
                    JNTU 2026
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Information & Text Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-black uppercase leading-none"
            >
              Hello!
            </motion.h2>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 text-lg sm:text-xl font-normal text-white leading-relaxed max-w-2xl"
            >
              I am <strong className="font-extrabold text-black uppercase tracking-wide">LOKKU GURAVAIAH</strong>, a Computer Science graduate from JNTU College of Engineering, Pulivendula (CGPA: 8.5). I specialize in building database-integrated full-stack web applications and implementing REST APIs.
            </motion.p>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-4 text-neutral-200 font-light leading-relaxed max-w-2xl"
            >
              Having completed web development internships at APSSDC, SmartBridge, and Infosys Springboard, I've gained practical hands-on experience designing and launching responsive websites, managing workflows, and using Git/GitHub for clean version control.
            </motion.p>

            {/* Floating Tech Logos */}
            <div className="mt-12 w-full">
              <h4 className="text-xs uppercase font-mono tracking-[0.25em] text-neutral-200 mb-6">
                Core database & frontend stack
              </h4>
              <div className="flex items-center gap-10">
                {/* React SVG */}
                <motion.div
                  className="animate-float-slow"
                  whileHover={{ scale: 1.15 }}
                >
                  <svg className="w-16 h-16 text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] cursor-pointer" viewBox="0 0 841.9 740.7" fill="none" stroke="currentColor" strokeWidth="20">
                    <ellipse cx="420.9" cy="370.3" rx="103.4" ry="266" transform="rotate(30,420.9,370.3)"/>
                    <ellipse cx="420.9" cy="370.3" rx="103.4" ry="266" transform="rotate(90,420.9,370.3)"/>
                    <ellipse cx="420.9" cy="370.3" rx="103.4" ry="266" transform="rotate(150,420.9,370.3)"/>
                    <circle cx="420.9" cy="370.3" r="45" fill="currentColor"/>
                  </svg>
                </motion.div>

                {/* MySQL Database Cylinder SVG */}
                <motion.div
                  className="animate-float-reverse-slow"
                  whileHover={{ scale: 1.15 }}
                >
                  <svg className="w-16 h-16 text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
                    <text x="12" y="14" fontSize="4.2" fontWeight="900" textAnchor="middle" fill="currentColor" stroke="none">MySQL</text>
                  </svg>
                </motion.div>

                {/* MongoDB Leaf Logo */}
                <motion.div
                  className="animate-float-slow"
                  whileHover={{ scale: 1.15 }}
                >
                  <svg className="w-16 h-16 text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2C12 2 6 7 6 12C6 16.5 9 19.5 12 22C15 19.5 18 16.5 18 12C18 7 12 2 12 2Z" strokeWidth="1.8" />
                    <path d="M12 2V22" strokeWidth="1.5" />
                    <path d="M12 7C9.5 9.5 9.5 12.5 12 15C14.5 12.5 14.5 9.5 12 7Z" fill="currentColor" fillOpacity="0.2" />
                  </svg>
                </motion.div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Jagged Torn-Paper SVG divider transitions from red to white next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 translate-y-[2px]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-white text-white">
          <path d="M0,10 L15,18 L30,5 L48,22 L65,12 L80,27 L98,14 L115,20 L130,7 L148,24 L165,11 L180,18 L200,4 L220,25 L240,15 L260,30 L280,12 L300,22 L320,8 L340,26 L360,18 L380,28 L400,10 L420,24 L440,14 L460,28 L480,18 L500,25 L520,10 L540,24 L560,12 L580,28 L600,15 L620,26 L640,8 L660,22 L680,14 L700,28 L720,18 L740,24 L760,12 L780,26 L800,10 L820,28 L840,18 L860,25 L880,10 L900,24 L920,12 L940,28 L960,15 L980,26 L1000,8 L1020,22 L1040,14 L1060,28 L1080,18 L1100,24 L1120,12 L1140,26 L1160,10 L1180,28 L1200,15 L1200,120 L0,120 Z" />
        </svg>
      </div>

    </section>
  )
}
