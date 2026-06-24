import React from 'react'
import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      title: "Predictive Transaction Intelligence for BFSI",
      category: "AI • ML • SECURE FINTECH",
      desc: "Built a web application integrating a machine learning model to analyze transaction data and identify fraudulent patterns. Implemented backend APIs for data processing and frontend components for displaying prediction results.",
      tags: ["React", "Python", "ML Model", "REST APIs"],
      github: "https://github.com/Guravaiah1/Predictive-transaction-Intelligence-for-BFSI.git",
      rotate: "hover:rotate-1",
      delay: 0
    },
    {
      title: "GrainPalette – Rice Variety Classification",
      category: "AI • PYTHON • MACHINE LEARNING",
      desc: "Developed a web-based application integrating a Python machine learning model to classify rice grain varieties. Implemented frontend interfaces for image upload and backend logic for model prediction and result display.",
      tags: ["Python", "ML Model", "JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/Guravaiah1/GrainPalette--A-Deep-Learning-Odyssey-In-Rice-Type-Classification.git",
      rotate: "hover:-rotate-1",
      delay: 100
    },
    {
      title: "Hospital Management System",
      category: "FULL STACK • DB INTEGRATION",
      desc: "Developed a full-stack web application using PHP and MySQL to manage patient records, doctor schedules, and billing operations. Implemented CRUD functionality and role-based workflows.",
      tags: ["PHP", "MySQL", "CRUD System", "Role Access"],
      github: "https://github.com/Guravaiah1/hospital-management-.git",
      rotate: "hover:rotate-0",
      delay: 200
    },
    {
      title: "College Website Platform",
      category: "FRONTEND • RESPONSIVE",
      desc: "Designed and developed a responsive college website using HTML, CSS, and Bootstrap to showcase college activities, department details, and news feeds.",
      tags: ["HTML5", "CSS3", "Bootstrap", "Responsive"],
      github: "https://github.com/Guravaiah1/Debug-stars.git",
      rotate: "hover:rotate-1",
      delay: 300
    }
  ]

  return (
    <section id="projects" className="relative bg-white text-black py-32 bg-grid-pattern overflow-hidden border-t border-neutral-100">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Header Section */}
        <div className="flex flex-col items-start text-left max-w-3xl mb-20 relative">
          <div className="inline-block px-4 py-1.5 border border-black/10 rounded-full text-xs font-mono tracking-widest text-black/60 shadow-sm bg-white uppercase mb-4">
            Portfolio
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight relative select-none">
            Projects That Define My Journey
            <svg className="absolute -bottom-4 left-0 w-48 h-3 text-[#ff2a2a]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
            </svg>
          </h2>

          <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed mt-8">
            A curated portfolio of production-grade platforms, full-stack microservices, and AI models built for scale and speed.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: project.delay / 1000, ease: [0.16, 1, 0.3, 1] }}
              className={`group bg-white border border-gray-200 rounded-[2rem] p-1.5 relative flex flex-col items-center hover:scale-[1.02] ${project.rotate} hover:border-red-400 hover:shadow-[0_20px_50px_rgba(255,42,42,0.12)] transition-all duration-700`}
            >
              {/* Rivet circle at top center */}
              <div className="w-4 h-4 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] absolute top-3 border border-gray-300 z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-800 rounded-full opacity-10"></div>
              </div>

              {/* Inner card content wrapper */}
              <div className="w-full h-full rounded-[1.4rem] mt-6 p-6 flex flex-col justify-between min-h-[310px] bg-[#f4f4f4] group-hover:bg-red-50/20 transition-colors duration-700">
                <div>
                  <span className="text-xs uppercase tracking-wider font-extrabold text-[#ff2a2a]/90 block mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight mb-3 group-hover:text-[#ff2a2a] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-medium mb-4">
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Tech capsules */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] md:text-xs font-bold rounded-md bg-white border border-gray-200/60 text-gray-600 shadow-[0_1px_2px_rgba(0,0,0,0.01)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action link */}
                  <div className="flex items-center gap-4 border-t border-gray-200/50 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-black text-gray-900 hover:text-[#ff2a2a] inline-flex items-center gap-1 transition-colors duration-300"
                    >
                      Source Code
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
