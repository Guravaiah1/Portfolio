import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Preloader({ onComplete }) {
  useEffect(() => {
    // Water-fill animation completes at 1.6s.
    // We add a brief 400ms pause, then trigger the exit shutter animation (total 2s).
    const timer = setTimeout(() => {
      onComplete()
    }, 2000)
    return () => clearTimeout(timer)
  }, [onComplete])

  const containerVariants = {
    initial: {
      y: '0%'
    },
    exit: {
      y: '-100%',
      transition: {
        duration: 1.0,
        ease: [0.85, 0, 0.15, 1], // Cinematic shutter opening ease
      }
    }
  }

  const fillVariants = {
    initial: {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'
    },
    animate: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      transition: {
        duration: 1.6,
        ease: [0.76, 0, 0.24, 1] // Smooth premium cinematic easing
      }
    }
  }

  const logoVariants = {
    initial: {
      scale: 1,
      opacity: 1
    },
    exit: {
      scale: 0.8,
      opacity: 0,
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1]
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      exit="exit"
      className="fixed inset-0 w-full h-full bg-brand-red flex items-center justify-center z-[100000]"
    >
      <motion.div 
        variants={logoVariants}
        className="relative select-none text-center"
      >
        {/* Background Layer: Dark Transparent Text */}
        <span className="text-black/15 font-black tracking-tighter text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] block">
          Guravaiah.
        </span>

        {/* Foreground Layer: White Text animated bottom-to-top */}
        <motion.span
          variants={fillVariants}
          initial="initial"
          animate="animate"
          className="absolute inset-0 text-white font-black tracking-tighter text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] block"
          style={{ pointerEvents: 'none' }}
        >
          Guravaiah.
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
