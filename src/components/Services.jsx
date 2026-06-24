import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Services() {
  const containerRef = useRef(null)
  
  // Track scroll within the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Map scroll progress to path length animation (starts revealing at 15% scroll, fully revealed at 85%)
  const pathLength = useTransform(scrollYProgress, [0.15, 0.85], [0, 1])

  const steps = [
    {
      num: "01",
      title: "Frontend Development",
      desc: "Crafting responsive and interactive user interfaces using React, JavaScript, Tailwind CSS, and modern frontend technologies to deliver seamless user experiences.",
      position: "right",
      rotate: "rotate-2",
      delay: 0.1
    },
    {
      num: "02",
      title: "Backend Development",
      desc: "Developing scalable API architectures and server-side components with Node.js and Express.js, ensuring secure communication and data processing.",
      position: "left",
      rotate: "-rotate-2",
      delay: 0.2
    },
    {
      num: "03",
      title: "Database Solutions",
      desc: "Structuring efficient relational and non-relational database schemas using MySQL and MongoDB to manage client data and core application states.",
      position: "right",
      rotate: "rotate-3",
      delay: 0.3
    },
    {
      num: "04",
      title: "Workflow & Git",
      desc: "Maintaining organized version control and software deployment workflows with Git, GitHub, and standard CI/CD deployment pipelines.",
      position: "left",
      rotate: "-rotate-3",
      delay: 0.4
    }
  ]

  // Custom Card wrapper component to animate active states
  const ProcessCard = ({ step }) => {
    return (
      <motion.div
        initial="inactive"
        whileInView="active"
        viewport={{ once: false, amount: 0.6 }}
        variants={{
          inactive: {
            backgroundColor: '#ffffff',
            color: '#111111',
            borderColor: '#e5e7eb',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
            scale: 0.98,
            y: 20,
            opacity: 0.7
          },
          active: {
            backgroundColor: '#FF2A2A',
            color: '#ffffff',
            borderColor: '#FF2A2A',
            boxShadow: '0 25px 50px rgba(255, 42, 42, 0.4)',
            scale: 1.03,
            y: 0,
            opacity: 1,
            transition: {
              type: "spring",
              stiffness: 120,
              damping: 15
            }
          }
        }}
        className={`relative w-full max-w-md p-8 md:p-10 rounded-[2rem] border transition-all duration-500 cursor-default select-none ${step.rotate} ${
          step.position === 'right' ? 'ml-auto' : 'mr-auto'
        }`}
      >
        {/* Dark red background overlay inside when active */}
        <motion.div 
          className="absolute inset-0 bg-red-950/10 rounded-[2rem] pointer-events-none opacity-0"
          variants={{
            inactive: { opacity: 0 },
            active: { opacity: 1 }
          }}
        />

        {/* Luggage Tag Hole Punch Detail */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-neutral-200 rounded-full flex items-center justify-center shadow-inner z-10">
          <div className="w-2.5 h-2.5 bg-neutral-950 rounded-full" />
        </div>
        {/* Black tag string */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-neutral-800 z-0" />

        {/* Card Content */}
        <div className="relative z-10 flex flex-col">
          <span className="font-serif italic text-4xl md:text-5xl font-light opacity-50 block leading-none">
            {step.num}
          </span>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-3">
            {step.title}
          </h3>
          <p className="mt-4 text-sm md:text-base leading-relaxed font-light opacity-80">
            {step.desc}
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <section 
      id="expertise" 
      ref={containerRef}
      className="relative bg-white text-black py-32 bg-grid-pattern overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Main Timeline Section */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* SVG S-Curve Path Background */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <svg 
              className="w-full h-full"
              viewBox="0 0 400 1300" 
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Underlay light dashed path */}
              <path
                d="M 300,100 C 280,260 120,270 100,430 C 80,590 320,620 300,780 C 280,940 120,970 100,1130"
                stroke="#e5e7eb"
                strokeWidth="4"
                strokeDasharray="12,12"
              />
              {/* Active animated dashed path */}
              <motion.path
                d="M 300,100 C 280,260 120,270 100,430 C 80,590 320,620 300,780 C 280,940 120,970 100,1130"
                stroke="#000000"
                strokeWidth="4.5"
                strokeDasharray="12,12"
                style={{ pathLength }}
              />
            </svg>
          </div>

          {/* Cards container */}
          <div className="relative z-10 flex flex-col space-y-24 md:space-y-32">
            
            {/* Row 1: Header (Left) and Card 01 (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full min-h-[300px]">
              
              {/* Left Column: Heading */}
              <div className="flex flex-col items-start text-left pr-4 relative z-10">
                <div className="inline-block px-4 py-1.5 border border-black/10 rounded-full text-xs font-mono tracking-widest text-black/60 shadow-sm bg-white uppercase">
                  My Expertise
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl uppercase mt-6 select-none heading-premium">
                  Building <br />
                  Modern Digital <br />
                  Solutions with <br />
                  Code & AI
                </h2>
                <p className="mt-6 text-sm text-neutral-600 font-light leading-relaxed max-w-sm">
                  Combining full-stack development, artificial intelligence, and cloud technologies to create scalable and impactful digital experiences.
                </p>
              </div>

              {/* Right Column: Card 01 */}
              <div className="relative z-10">
                <ProcessCard step={steps[0]} />
              </div>

            </div>

            {/* Row 2: Card 02 (Left) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full min-h-[260px]">
              <div className="relative z-10">
                <ProcessCard step={steps[1]} />
              </div>
              <div className="hidden md:block" />
            </div>

            {/* Row 3: Card 03 (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full min-h-[260px]">
              <div className="hidden md:block" />
              <div className="relative z-10">
                <ProcessCard step={steps[2]} />
              </div>
            </div>

            {/* Row 4: Card 04 (Left) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full min-h-[260px]">
              <div className="relative z-10">
                <ProcessCard step={steps[3]} />
              </div>
              <div className="hidden md:block" />
            </div>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-28 flex flex-col items-center justify-center">
          <motion.div
            initial={{ rotate: -2, scale: 0.95 }}
            whileInView={{ rotate: 1, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center font-serif italic text-3xl md:text-4xl text-black/70 cursor-default select-none mt-6"
          >
            "Ready to be delivered!"
          </motion.div>
        </div>

      </div>
    </section>
  )
}
