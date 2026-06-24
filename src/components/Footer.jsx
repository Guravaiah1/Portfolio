import React from 'react'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  // Fade-up animation variants
  const revealVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <footer id="footer" className="relative bg-brand-dark text-white pt-24 pb-12 overflow-hidden border-t border-white/5 select-none">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between min-h-[50vh]">
        
        {/* Top Section: Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-16">
          
          {/* Left: Services list */}
          <div className="flex flex-col space-y-3">
            <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">Focus Areas</span>
            <p className="text-xs font-mono tracking-widest text-neutral-300 uppercase leading-relaxed">
              Full Stack Web<br />
              Database Solutions<br />
              API Architectures<br />
              ML Web Applications
            </p>
          </div>

          {/* Center: Experience */}
          <div className="flex flex-col space-y-3">
            <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">Experience</span>
            <p className="text-xs font-mono tracking-widest text-neutral-300 uppercase leading-relaxed">
              B.Tech CSE Graduate<br />
              3+ Internships Completed
            </p>
        
          </div>

          {/* Right: Availability */}
          <div className="flex flex-col space-y-3">
            <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">Availability</span>
            <p className="text-xs font-mono tracking-widest text-neutral-300 uppercase leading-relaxed">
              Available Worldwide<br />
              Based in Andhra Pradesh, India
            </p>
            <p className="text-xs font-mono tracking-widest text-white/40 uppercase pt-2">
              EST. 2026 — CURRENT
            </p>
          </div>

        </div>

        {/* Center Section: Massive Branding Typography centerpiece */}
        <div className="py-16 md:py-24 overflow-hidden">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
            className="flex justify-center"
          >
            <h2 className="text-8xl sm:text-[9rem] md:text-[12rem] lg:text-[15rem] font-black tracking-tighter leading-none text-neutral-200 lowercase transition-all duration-700 hover:text-white hover:drop-shadow-[0_0_35px_rgba(255,255,255,0.18)] cursor-default select-none">
              Guravaiah
            </h2>
          </motion.div>
        </div>

        {/* Bottom Section: Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 items-center text-[10px] font-mono text-white/50 tracking-widest uppercase">
          
          {/* Left: Copyright */}
          <div className="text-left">
            © {currentYear} Lokku Guravaiah.
          </div>

          {/* Center: Email */}
          <div className="md:text-center">
            <a 
              href="mailto:guravaiahguru04@gmail.com" 
              className="text-white hover:text-brand-red transition-colors duration-300 underline underline-offset-4 decoration-white/20 hover:decoration-brand-red"
            >
              guravaiahguru04@gmail.com
            </a>
          </div>

          {/* Right: Phone number */}
          <div className="md:text-right">
            <a 
              href="tel:+918977299782" 
              className="hover:text-white transition-colors duration-300"
            >
              +91 8977299782
            </a>
          </div>

        </div>

      </div>

    </footer>
  )
}
