import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false
  })
  
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY

    if (!accessKey || accessKey === 'your_access_key_here') {
      alert("Email delivery service is not configured yet. Please request your free Access Key at web3forms.com and add it to the VITE_WEB3FORMS_KEY variable in your .env file.")
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          message: formData.message,
          subject: `New Message from ${formData.firstName} ${formData.lastName} (Portfolio Contact Form)`,
          from_name: "Lokku Guravaiah Portfolio"
        })
      })

      const result = await response.json()
      if (result.success) {
        setIsSubmitted(true)
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          permission: false
        })
        setTimeout(() => {
          setIsSubmitted(false)
        }, 5000)
      } else {
        alert(result.message || "Something went wrong. Please try again or email me directly at guravaiahguru04@gmail.com")
      }
    } catch (error) {
      console.error(error)
      alert("Could not connect to the mail server. Please email me directly at guravaiahguru04@gmail.com")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="w-full bg-white font-sans py-24 px-6 md:px-12 relative overflow-hidden bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
      <div className="max-w-7xl mx-auto relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-4 flex flex-col justify-between relative z-20">
            <div>
              <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs font-bold text-gray-600 mb-4 shadow-sm bg-white uppercase">
                Get In Touch
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight relative inline-block mb-8">
                Let's Build Something Great.
                <svg className="absolute -bottom-2 left-0 w-36 h-2 text-[#ff2a2a]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
                </svg>
              </h2>
              
              <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed mb-10 max-w-sm">
                Have a project in mind, want to collaborate, or just want to say hi? Feel free to drop a message!
              </p>

              {/* Developer Details */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#ff2a2a] bg-red-50/50 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Email Me</p>
                    <a href="mailto:guravaiahguru04@gmail.com" className="text-gray-950 font-bold hover:text-[#ff2a2a] transition-colors text-sm break-all">
                      guravaiahguru04@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#ff2a2a] bg-red-50/50 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Call Me</p>
                    <a href="tel:+918977299782" className="text-gray-950 font-bold hover:text-[#ff2a2a] transition-colors text-sm">
                      +91 8977299782
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#ff2a2a] bg-red-50/50 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Location</p>
                    <p className="text-gray-950 font-bold text-sm">
                      Andhra Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#ff2a2a] bg-red-50/50 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">LinkedIn</p>
                    <a 
                      href="https://www.linkedin.com/in/lokku-guravaiah-52912827b" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-950 font-bold hover:text-[#ff2a2a] transition-colors text-sm"
                    >
                      Click me to Connect
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#ff2a2a] bg-red-50/50 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">GitHub</p>
                    <a 
                      href="https://github.com/Guravaiah1" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-950 font-bold hover:text-[#ff2a2a] transition-colors text-sm"
                    >
                      Check Out My Repositories
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-gray-100 hidden lg:block">
              <p className="text-xs text-gray-400 font-mono">
                © {new Date().getFullYear()} Lokku Guravaiah.
              </p>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-8 relative z-10 w-full flex justify-end items-end">
            <div className="bg-[#ff2a2a] w-full p-8 md:p-16 text-white flex flex-col justify-between rounded-[2rem] shadow-2xl shadow-red-950/20 border border-red-500/10 relative overflow-hidden min-h-[500px]">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex flex-col justify-between h-full"
                  >
                    <div className="text-xs font-bold tracking-[0.2em] mb-12 md:mb-20 uppercase opacity-90">Reach Us</div>
                    
                    <form onSubmit={handleSubmit} className="flex flex-col gap-12 md:gap-16 w-full">
                      <div className="flex flex-col md:flex-row gap-12 md:gap-20 w-full">
                        <div className="flex-1 flex flex-col gap-10">
                          
                          <div className="relative">
                            <input 
                              id="firstName" 
                              placeholder="First Name" 
                              required 
                              className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white font-medium rounded-none" 
                              type="text" 
                              value={formData.firstName}
                              onChange={handleChange}
                            />
                          </div>
                          
                          <div className="relative">
                            <input 
                              id="lastName" 
                              placeholder="Last Name" 
                              required 
                              className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white font-medium rounded-none" 
                              type="text" 
                              value={formData.lastName}
                              onChange={handleChange}
                            />
                          </div>
                          
                          <div className="relative">
                            <input 
                              id="email" 
                              placeholder="Email" 
                              required 
                              className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white font-medium rounded-none" 
                              type="email" 
                              value={formData.email}
                              onChange={handleChange}
                            />
                          </div>

                        </div>
                        
                        <div className="flex-1 flex flex-col">
                          <div className="relative h-full flex flex-col">
                            <textarea 
                              id="message" 
                              placeholder="Type your message here" 
                              required 
                              className="w-full h-full min-h-[120px] bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white font-medium resize-none rounded-none"
                              value={formData.message}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col md:flex-row gap-12 mt-4">
                        <div className="flex-1 flex items-start gap-4 text-sm font-medium text-white/90">
                          <input 
                            id="permission" 
                            className="mt-1 w-4 h-4 rounded-sm border-white/40 bg-transparent text-white focus:ring-white focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer" 
                            type="checkbox" 
                            style={{ accentColor: 'white' }}
                            checked={formData.permission}
                            onChange={handleChange}
                          />
                          <label htmlFor="permission" className="cursor-pointer max-w-[280px] leading-snug select-none">
                            I give permission to contact me at this email address.
                          </label>
                        </div>
                        
                        <div className="flex-1 flex flex-col gap-8 text-xs text-white/70 font-medium">
                      
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                           
                            <button 
                              type="submit" 
                              disabled={isSubmitting}
                              className="px-8 py-3 rounded-full border border-white/40 text-white font-bold flex items-center justify-center gap-3 hover:bg-white hover:text-[#ff2a2a] transition-all duration-300 group whitespace-nowrap self-start sm:self-auto disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {isSubmitting ? 'Sending...' : 'Send'}
                              {!isSubmitting && (
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-[#ff2a2a]"
                  >
                    <div className="w-20 h-20 bg-white text-[#ff2a2a] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-950/20">
                      <Check size={40} strokeWidth={3} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black mb-3">Message Sent!</h3>
                    <p className="text-white/80 max-w-sm text-sm md:text-base leading-relaxed">
                      Thank you, {formData.firstName}. Your message has been sent successfully. Lokku will get back to you shortly!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
