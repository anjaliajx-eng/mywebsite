import React from 'react';
import bg from '../assets/bg-contact.webp'; 
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles, MoveRight } from 'lucide-react';

const ContactPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-48 pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
        
        {/* BACKGROUND IMAGE LAYER */}
        <div className="absolute inset-0 z-0"> {/* z-index ko 0 rakha hai */}
          <img 
            src={bg} 
            alt="Hero Background"
            className="w-full h-full object-cover"
            onError={(e) => console.error("Image path is incorrect or file missing")}
          />
          {/* Dark Overlay  */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" /> 
          {/* Bottom Fade */}
          <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-sm font-medium mb-8 backdrop-blur-md"
          >
            <Sparkles size={16} /> Let's Collaborate
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-white via-white/90 to-gray-400 bg-clip-text text-transparent leading-[0.9]"
          >
            Contact <span className="text-purple-500">Us</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-3xl text-gray-200 text-xl md:text-2xl leading-relaxed mt-2"
          >
            Ready to turn your vision into reality? We’re here to help. <br />
            Reach out for inquiries, partnerships, or just to explore ideas together.
          </motion.p>
          
          <motion.a 
            href="#contact-form"
            className="mt-12 flex items-center gap-2 text-purple-400 font-semibold group cursor-pointer"
          >
            Scroll to form <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <motion.section 
        id="contact-form"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto px-6 pb-40 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Side: Contact Info */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-10">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-700 to-indigo-700 rounded-3xl blur opacity-30 group-hover:opacity-70 transition duration-1000"></div>
              
              <div className="relative bg-[#0f0f0f]/95 border border-white/10 p-10 rounded-3xl backdrop-blur-3xl">
                <h3 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Connect with us</h3>
                
                <div className="space-y-10">
                  {[
                    { icon: Mail, label: "Email us", val: "Kunalconnects07@gmail.com" },
                    { icon: Phone, label: "Call us", val: "+91 7739089115" },
                    { icon: MapPin, label: "Location", val: "Noida, Sector-132, U.P, India" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 group/item">
                      <div className="p-5 bg-purple-500/10 rounded-3xl border border-purple-500/20 group-hover/item:bg-purple-600 transition-all duration-300">
                        <item.icon size={26} className="text-purple-400 group-hover/item:text-white" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">{item.label}</p>
                        <p className="text-xl md:text-2xl font-semibold text-gray-100 mt-1">{item.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-9 bg-gradient-to-br from-purple-900/30 border border-purple-500/10 rounded-3xl backdrop-blur-sm shadow-xl">
              <MessageSquare className="text-purple-500 mb-5 w-7 h-7" />
              <p className="text-gray-300 text-lg italic font-medium leading-relaxed">"Great design is a conversation. Let's start ours today."</p>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <div className="relative">
                <div className="absolute -inset-1.5 bg-gradient-to-b from-purple-800/40 to-indigo-800/10 rounded-[30px] blur-xl opacity-60"></div>
                
                <div className="relative bg-[#0f0f0f] border border-white/5 p-10 md:p-14 rounded-[30px] shadow-3xl">
                <h3 className="text-3xl font-bold mb-10">Send us a message</h3>

                <form className="space-y-9">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-9">
                        <div className="space-y-3.5">
                            <label className="text-sm font-semibold text-gray-400">Full Name</label>
                            <input type="text" placeholder="Enter Your Name..." className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-7 py-5 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white" />
                        </div>
                        <div className="space-y-3.5">
                            <label className="text-sm font-semibold text-gray-400">Email Address</label>
                            <input type="email" placeholder="Enter Email" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-7 py-5 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white" />
                        </div>
                    </div>

                    <div className="space-y-3.5">
                        <label className="text-sm font-semibold text-gray-400">Your Message</label>
                        <textarea rows="6" placeholder="Tell us about your project..." className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-7 py-5 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white resize-none" />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-5.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3.5 shadow-xl transition-all"
                    >
                        Send Inquiry <Send size={22} />
                    </motion.button>
                </form>
                </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default ContactPage;