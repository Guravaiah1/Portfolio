import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, ChevronDown } from 'lucide-react'

export default function Hero() {
  const videoRef = useRef(null)
  const [isMuted, setIsMuted] = useState(true)

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5
      }
    }
  }

  const fadeUpVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1]
      }
    }
  }

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.9
      }
    }
  }

  return (
    <section id="home" className="relative h-screen w-full flex items-center bg-[#ff2a2a] overflow-hidden select-none">
      
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-all duration-1000 opacity-90"
        src="/portfolio video.mp4"
        style={{ filter: 'saturate(1.25) contrast(1.05) brightness(1.02)' }}
      />

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10" />

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Staggered Typography */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="md:col-span-7 flex flex-col items-start text-left"
        >
          <motion.h1 
            variants={fadeUpVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.1] text-white"
          >
            Hi, I’m a<br />
            <span className="text-white">
              Full Stack Developer
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="mt-6 max-w-lg text-base sm:text-lg text-white font-medium leading-relaxed tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
          >
            I build fast, scalable and modern web applications using React, Node.js and Tailwind CSS.
          </motion.p>

          <motion.div
            variants={fadeUpVariants}
            className="mt-8 flex flex-wrap gap-4"
          >
            {/* Primary CTA */}
            <a
              href="#projects"
              className="px-8 py-4 bg-white text-black rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:bg-neutral-100 shadow-lg"
            >
              View My Work
            </a>

            {/* Secondary CTA */}
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent text-white border border-white/60 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-[#ff2a2a] hover:border-white shadow-lg"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Mute/Unmute Control */}
        <div className="md:col-span-5 flex flex-col items-center justify-center md:items-end md:pr-10 lg:pr-20">
          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-3"
          >
            <button
              onClick={handleMuteToggle}
              className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg group"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? (
                <VolumeX size={24} className="text-white group-hover:scale-110 transition-transform" />
              ) : (
                <Volume2 size={24} className="text-white group-hover:scale-110 transition-transform" />
              )}
            </button>
            <span className="text-[10px] font-bold tracking-[0.25em] text-white/90 uppercase font-sans select-none">
              {isMuted ? 'UNMUTE REEL' : 'MUTE REEL'}
            </span>
          </motion.div>
        </div>

      </div>

      {/* Desktop Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="text-white"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>

    </section>
  )
}
