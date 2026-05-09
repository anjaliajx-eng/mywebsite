import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import bg from '../assets/bg-about.webp';
import Anjali from '../assets/Anjali.png';
import Kunal from '../assets/Kunal Rajput.jpg';
import Vivek from '../assets/Vivek.jpg';

const AboutPage = () => {
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -100]); // For parallax

  const team = [
    { name: "Anjali Singh", role: "Full-Stack Developer", img: Anjali },
    { name: "Kunal Singh", role: "Founder & Marketing Specialist", img: Kunal },
    { name: "Vivek Kumar", role: "Full-Stack Developer", img: Vivek },
  ];

  const values = [
    {
      title: "What We Stand For",
      desc: "Hum authenticity aur radical transparency mein believe karte hain. Data aur creativity ka perfect balance.",
      icon: "✨",
      color: "from-purple-500/20"
    },
    {
      title: "Our Mission",
      desc: "Brands ko digital noise se nikal kar market leader banana. Simple aur scalable solutions design karna.",
      icon: "🚀",
      color: "from-blue-500/20"
    },
    {
      title: "Our Vision",
      desc: "Ek aisa ecosystem jahan technology aur emotions ka blend ho, jo memorable experience provide kare.",
      icon: "👁️",
      color: "from-pink-500/20"
    }
  ];

  return (
    <div className="bg-[#050505] text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      
      {/* --- HERO SECTION WITH PARALLAX --- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        <motion.div 
          style={{ y: yRange, backgroundImage: `url(${bg})` }}
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#050505] z-10"></div>
        
        <div className="max-w-7xl mx-auto text-center z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase italic leading-none">
              <span className="block text-transparent stroke-text" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>OUR</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-white to-blue-400">STORY</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-gray-400 mt-8 text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            We don't just build websites; we craft <span className="text-white font-medium italic">Digital Legacies</span> that stand the test of time.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-purple-500 rounded-full"></div>
        </motion.div>
      </section>

      {/* --- CORE VALUES (Floating Cards) --- */}
      <section className="py-32 px-6 relative">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-10">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`group relative p-12 rounded-[2.5rem] border border-white/10 bg-gradient-to-br ${item.color} to-white/5 backdrop-blur-xl hover:scale-[1.02] transition-all duration-500`}
              >
                <div className="text-5xl mb-8 bg-white/10 w-20 h-20 flex items-center justify-center rounded-2xl group-hover:bg-purple-500 transition-colors duration-500">
                  {item.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight">{item.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed font-light italic">
                  "{item.desc}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEAM SECTION (Clean & Modern) --- */}
      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="mb-20 space-y-4">
           <motion.span 
             initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
             className="text-purple-500 font-mono tracking-[0.3em] uppercase text-sm"
           >
             The Creative Force
           </motion.span>
           <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic">
             Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Minds</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group rounded-[3rem] overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden bg-neutral-900">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
              
              <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                 <h4 className="text-3xl font-bold">{member.name}</h4>
                 <div className="w-10 h-1 bg-purple-500 my-3 group-hover:w-full transition-all duration-700"></div>
                 <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-20 border-t border-white/5 text-center">
          <h2 className="text-2xl md:text-4xl font-light text-gray-400">Ready to start your project?</h2>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            className="mt-8 px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-purple-500 hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            GET IN TOUCH
          </motion.button>
      </section>
    </div>
  );
};

export default AboutPage;