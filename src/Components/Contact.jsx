import React from 'react';
import bg from '../assets/bg-contact.webp'; 
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles, MoveRight, ExternalLink } from 'lucide-react';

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
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center px-6 overflow-hidden">
        
        {/* ENHANCED BACKGROUND LAYER */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={bg} 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-50"
          />
          {/* Creative Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-[#050505]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-xl"
          >
            <Sparkles size={14} className="animate-pulse" /> Get in touch
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-[10rem] font-black tracking-tighter mb-4 leading-none"
          >
            TALK <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>TO</span> US
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-light"
          >
            Have a project in mind? Let’s create something <span className="text-white italic">extraordinary</span> together.
          </motion.p>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <motion.section 
        id="contact-form"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto px-6 pb-32 -mt-20 relative z-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Side: Contact Info */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
            <div className="relative bg-[#0f0f0f] border border-white/5 p-10 rounded-[2.5rem] backdrop-blur-3xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[60px] group-hover:bg-purple-500/20 transition-all" />
              
              <h3 className="text-3xl font-bold mb-12 tracking-tight">Contact <br/>Information</h3>
              
              <div className="space-y-8">
                {[
                  { icon: Mail, label: "Write to us", val: "Kunalconnects07@gmail.com", link: "mailto:Kunalconnects07@gmail.com" },
                  { icon: Phone, label: "Call us directly", val: "+91 7739089115", link: "tel:+917739089115" },
                  { icon: MapPin, label: "Our Base", val: "Noida, Sector-132, U.P, India", link: "#" }
                ].map((item, i) => (
                  <a href={item.link} key={i} className="flex items-center gap-6 group/item cursor-pointer">
                    <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10 group-hover/item:bg-purple-600 group-hover/item:border-purple-500 transition-all duration-500">
                      <item.icon size={22} className="text-gray-400 group-hover/item:text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-purple-500 font-bold mb-1">{item.label}</p>
                      <p className="text-lg font-medium text-gray-200 flex items-center gap-2">
                        {item.val} <ExternalLink size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="p-8 bg-purple-600 rounded-[2.5rem] flex items-center gap-6 group cursor-pointer overflow-hidden relative">
               <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
               <MessageSquare className="text-white w-10 h-10 relative z-10" />
               <p className="text-white text-xl font-bold relative z-10">Chat on WhatsApp</p>
               <MoveRight className="ml-auto text-white group-hover:translate-x-2 transition-transform relative z-10" />
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <div className="bg-[#0f0f0f] border border-white/5 p-8 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <h3 className="text-3xl font-bold mb-10 tracking-tight">Send a message</h3>

                <form className="space-y-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Full Name</label>
                          <input type="text" placeholder="Enter Your Name ....." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 focus:bg-purple-500/5 transition-all text-white placeholder:text-gray-700" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Email Address</label>
                          <input type="email" placeholder="abc@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 focus:bg-purple-500/5 transition-all text-white placeholder:text-gray-700" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Tell us about your project</label>
                        <textarea rows="5" placeholder="I have an idea for..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 focus:bg-purple-500/5 transition-all text-white resize-none placeholder:text-gray-700" />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-purple-500 hover:text-white transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                    >
                        Submit Message <Send size={20} />
                    </motion.button>
                </form>

                {/* Corner accent */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/5 blur-[80px] rounded-full" />
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default ContactPage;