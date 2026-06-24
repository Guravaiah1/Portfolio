import React from 'react'
import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React", "JavaScript", "HTML5", "CSS3" ]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "Python", "REST APIs", "MySQL", "MongoDB","Django","Flask"]
    },
    {
      title: "AI & Machine Learning",
      skills: ["Machine Learning", "NLP", "Generative AI", "LLMs","Prompt Engineering"]
    },
    {
      title: "Tools & Cloud",
      skills: ["Git", "GitHub", "Docker", "Postman", "CI/CD", "AWS"]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section id="skills" className="relative bg-white text-black py-32 bg-grid-pattern overflow-hidden border-t border-neutral-100">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Left-aligned Header Section */}
        <div className="flex flex-col items-start text-left max-w-3xl mb-12 relative">
          <div className="inline-block px-4 py-1.5 border border-black/10 rounded-full text-xs font-mono tracking-widest text-black/60 shadow-sm bg-white uppercase mb-4">
            Technical Stack
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-black mb-2 tracking-tight">
            Technologies I Work With
          </h2>
          <p className="text-sm text-black/60 font-normal">
            Full-stack expertise across modern development, AI, and cloud infrastructure.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}
              className="bg-white border border-neutral-200/80 p-8 rounded-[2rem] shadow-sm flex flex-col justify-start transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-neutral-900 mb-6">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2.5 rounded-full text-xs font-medium bg-neutral-50 text-neutral-800 border border-neutral-200 hover:border-brand-red/35 hover:bg-neutral-100 transition-all duration-300 select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

    </section>
  )
}
