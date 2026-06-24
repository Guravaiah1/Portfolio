import React, { useRef } from 'react'

export default function Certifications() {
  const scrollRef = useRef(null)
  const pathRef = useRef(null)
  const isDown = useRef(false)
  const startX = useRef(0)
  const scrollLeftState = useRef(0)

  const certifications = [
    {
      num: "01",
      tag: "Ai ",
      title: "Ai fundamentals",
      issuer: "IBM",
      link: "https://drive.google.com/file/d/15LaCHYrFECfVqPEy1z9-9wVWMiLYQn_A/view?usp=sharing"
    },
    {
      num: "02",
      tag: "Database",
      title: "Structured Query Language (SQL) ",
      issuer: "IBM-EDX",
      link: "https://drive.google.com/file/d/1nCi5XIWPSXLGWp6yjJOhr71Nen9lnsn1/view?usp=sharing"
    },
    {
      num: "03",
      tag: "Ai",
      title: "Artificial Intelligence ",
      issuer: "Infosys|Springboard",
      link: "https://drive.google.com/file/d/1I1ly2XSjBon2tN7rCaTHRec9y_RDACcO/view?usp=sharing"
    },
    {
      num: "04",
      tag: "Deep Learning",
      title: "Introduction to Deep Lerning ",
      issuer: "Infosys|Springboard",
      link: "https://drive.google.com/file/d/1h-DWOGmjBjOMr9a4c_MLng5XlpO-tu5U/view?usp=sharing"
    },
    {
      num: "05",
      tag: "NPTEL",
      title: "Introduction to Machine Learning",
      issuer: "IIT Madras / NPTEL",
      link: "https://drive.google.com/file/d/1H02MD0SYgPgu24odi-wsA9XfNMItBLB4/view?usp=sharing"
    },
    {
      num: "06",
      tag: "Internship",
      title: "Python Full Stack Development Intern",
      issuer: "Infosys|Springboard",
      link: "https://drive.google.com/file/d/1JvOqkQFA5RdoBDrr2lHhMRdb9hLjkkIs/view?usp=sharing"
    },
    {
      num: "07",
      tag: "PE",
      title: "Prompt Engineering ",
      issuer: "Infosys|Springboard",
      link: "https://drive.google.com/file/d/1fkHzi_GTA2QjqvXQ90CwNHJli5c3L_io/view?usp=sharing"
    },
    {
      num: "08",
      tag: "Ai",
      title: "Introduction To Modern Ai",
      issuer: "Cisco Networking Academy",
      link: "https://drive.google.com/file/d/1bjBy-r2IQWm6z09LwfSeei-xWw18amLi/view?usp=sharing"
    },
    {
      num: "09",
      tag: "Tool",
      title: "Microsoft Copilot",
      issuer: "Linkedin Learning",
      link: "https://drive.google.com/file/d/1G368qnclWTnKbriWEDpsw3F7RKDEqeMs/view?usp=sharing"
    },
    {
      num: "10",
      tag: "NPTEL",
      title: "Privacy and Security in Online Social Media",
      issuer: "IIT Hyderabad",
      link: "https://drive.google.com/file/d/1j9_0NXy7yn4ctrzgdf1TqaB-5vdje2IQ/view?usp=sharing"
    },
    {
      num: "11",
      tag: "Programmeing",
      title: "Python Essentials ",
      issuer: "Cisco Networking Academy",
      link: "https://drive.google.com/file/d/1BSDysmT097ZM0aMziuKdtRM0zNCifna_/view?usp=sharing"
    },
    {
      num: "12",
      tag: "Internship",
      title: "Artificial intelligence and Machine Learning Internship",
      issuer: "APSCHE",
      link: "https://drive.google.com/file/d/1joREGuZOGfXXhFXvFO75BzI2GploW0e9/view?usp=sharing"
    },
    {
      num: "13",
      tag: "Programming",
      title: "Python",
      issuer: "HackerRank",
      link: "https://drive.google.com/file/d/1qGItK-V3N-q1ZZA6vu-B-HdOdUEMfsEO/view?usp=sharing"
    },
    {
      num: "14",
      tag: "Internship",
      title: "Artificial Intelligence and Machine Learning Internship",
      issuer: "AICTE|Edunet",
      link: "https://drive.google.com/file/d/1k5EznnIVMpc41gcPpOJ11HeLH1CMit1u/view?usp=sharing"
    }
  ]

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 310
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const handleScrollEvent = (e) => {
    const scrollLeft = e.target.scrollLeft
    if (pathRef.current) {
      pathRef.current.style.transform = `translateX(${-scrollLeft}px)`
    }
  }

  const handleMouseDown = (e) => {
    isDown.current = true
    startX.current = e.pageX - scrollRef.current.offsetLeft
    scrollLeftState.current = scrollRef.current.scrollLeft
    scrollRef.current.style.cursor = 'grabbing'
  }

  const handleMouseLeave = () => {
    isDown.current = false
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab'
    }
  }

  const handleMouseUp = () => {
    isDown.current = false
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab'
    }
  }

  const handleMouseMove = (e) => {
    if (!isDown.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX.current) * 1.5 // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeftState.current - walk
  }

  return (
    <section id="certifications" className="w-full bg-white font-sans py-20 px-6 md:px-12 relative overflow-hidden bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
      <div className="max-w-7xl mx-auto relative w-full">
        
        {/* Header Section */}
        <div className="mb-14 flex justify-between items-end relative w-full z-20 flex-shrink-0">
          <div className="relative max-w-xl">
            <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs font-bold text-gray-600 mb-4 shadow-sm bg-white uppercase">
              System Badges
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight relative inline-block">
              Professional Credentials
              <svg className="absolute -bottom-2 left-0 w-36 h-2 text-[#ff2a2a]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
              </svg>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 mb-1">
            <button 
              onClick={() => handleScroll('left')}
              className="p-4 rounded-full border border-gray-300 text-gray-800 bg-white hover:border-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center" 
              aria-label="Scroll Left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="p-4 rounded-full border border-gray-300 text-gray-800 bg-white hover:border-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center" 
              aria-label="Scroll Right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div className="relative w-full py-8 overflow-visible">
          {/* Timeline background dashed S-path */}
          <svg className="absolute top-[40px] left-0 w-full h-4 pointer-events-none z-0 hidden md:block" fill="none">
            <path 
              ref={pathRef}
              d="M -50,8 Q 200,16 450,4 Q 700,-4 950,8 Q 1200,16 1450,4 Q 1700,-4 1950,8 Q 2200,16 2450,4 Q 2700,-4 2950,8 Q 3200,16 3450,4 Q 3700,-4 3950,8 Q 4200,16 4450,4 Q 4700,-4 4950,8 Q 5200,16 5450,4 Q 5700,-4 5950,8 L 20000,8" 
              stroke="#cbd5e1" 
              strokeWidth="2" 
              strokeDasharray="6 8"
            ></path>
          </svg>

          {/* Cards Track */}
          <div 
            ref={scrollRef}
            onScroll={handleScrollEvent}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className="flex gap-6 overflow-x-auto pb-6 scroll-smooth no-scrollbar select-none relative z-10 cursor-grab active:cursor-grabbing"
          >
            {certifications.map((cert) => (
              <div 
                key={cert.num} 
                className="group w-[265px] sm:w-[290px] h-[220px] flex-shrink-0 [perspective:1000px]"
              >
                <div className="relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Front Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white border border-gray-200 rounded-[2rem] p-1.5 flex flex-col items-center hover:border-red-400 hover:shadow-[0_20px_45px_rgba(255,42,42,0.1)] transition-all duration-500">
                    
                    {/* Metal rivet detail */}
                    <div className="w-4 h-4 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] absolute top-3 border border-gray-300 z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-gray-800 rounded-full opacity-10"></div>
                    </div>

                    {/* Content inside front face */}
                    <div className="w-full h-full rounded-[1.4rem] mt-6 p-5 flex flex-col justify-between bg-[#f4f4f4] group-hover:bg-red-50/20 transition-colors duration-700">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#ff2a2a]/90">
                            {cert.tag}
                          </span>
                          <span className="text-xs font-bold font-serif italic text-gray-400">
                            {cert.num}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-gray-900 tracking-tight mb-1 group-hover:text-[#ff2a2a] transition-colors duration-300 leading-snug line-clamp-2">
                          {cert.title}
                        </h3>
                      </div>

                      <div className="border-t border-gray-200/50 pt-3 mt-3">
                        <p className="text-gray-400 text-[9px] font-bold tracking-tight uppercase">
                          Issued System Node
                        </p>
                        <p className="text-gray-700 text-xs font-semibold truncate">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Back Face (Flip) */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-[2rem] p-5 flex flex-col justify-between shadow-[0_20px_45px_rgba(0,0,0,0.3)]">
                    
                    <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/10">
                        <svg className="w-4 h-4 text-[#ff2a2a]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                        </svg>
                      </div>
                      <span className="text-[10px] tracking-widest font-mono text-gray-500 font-bold uppercase">
                        Secured Node
                      </span>
                    </div>

                    <div className="my-auto text-center px-2 flex flex-col items-center justify-center">
                      <p className="text-[10px] text-gray-400 font-mono mb-1 uppercase tracking-wider">
                        Verification Object
                      </p>
                      <h4 className="text-xs text-white font-medium line-clamp-2 mb-4">
                        {cert.title}
                      </h4>
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 bg-[#ff2a2a] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition-colors duration-300 shadow-md shadow-red-900/30 select-none"
                      >
                        <span>View PDF Certificate</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                        </svg>
                      </a>
                    </div>

                    <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 border-t border-gray-800 pt-2">
                      <span>SYS ID: #{cert.num}</span>
                      <span className="text-[#ff2a2a] font-bold">VERIFIED</span>
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
