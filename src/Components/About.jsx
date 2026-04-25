import React from 'react';
import { motion } from 'framer-motion';
import bg from '../assets/bg-about.webp';
import Anjali from '../assets/Anjali.png';
import Kunal from '../assets/Kunal Rajput.jpg';
import Vivek from '../assets/Vivek.jpg';

const AboutPage = () => {
  const team = [
    { name: "Anjali Singh", role: "Full-Stack Developer", img: Anjali },
    { name: "Kunal Singh", role: "Founder & Digital Marketing Specialist", img: Kunal },
    { name: "Vivek Kumar", role: "Backend Developer", img: Vivek },
  ];

  const values = [
    {
      title: "What We Stand For",
      desc: "Hum authenticity aur radical transparency mein believe karte hain. Hamara har decision data aur creativity ke perfect balance par base hota hai.",
      icon: "✨",
      color: "from-purple-500/20"
    },
    {
      title: "Our Mission",
      desc: "Brands ko digital noise se nikal kar unhe market leader banana. Hum complex problems ke liye simple aur scalable solutions design karte hain.",
      icon: "🚀",
      color: "from-blue-500/20"
    },
    {
      title: "Our Vision",
      desc: "Ek aisa digital ecosystem create karna jahan technology aur human emotions ka blend ho, jo users ko ek memorable experience provide kare.",
      icon: "👁️",
      color: "from-pink-500/20"
    }
  ];

  return (
    <div className="bg-[#050505] text-white selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section 
       className="relative min-h-[70vh] flex flex-col items-center justify-center px-6 overflow-hidden"
       style={{
        backgroundImage:`url(${bg})`,
        backgroundSize:'cover',
        backgroundPosition:'center',
        backgroundColor:'#050505'
       }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-9xl font-black tracking-tighter uppercase italic"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Story</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 mt-6 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Digital boundaries ko push karna hamari habit hai. Hum sirf build nahi karte, hum innovate karte hain.
          </motion.p>
        </div>
      </section>

      {/* --- CORE VALUES SECTION (Mission, Vision, Stand For) --- */}
      <section className="py-24 px-6 relative">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none overflow-hidden">
             <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px]"></div>
             <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative p-10 rounded-[40px] border border-white/5 bg-gradient-to-br ${item.color} to-transparent backdrop-blur-3xl group hover:border-purple-500/30 transition-all duration-500`}
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
                
                {/* Decorative corner glow */}
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEXT CONTENT SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold italic tracking-tighter mb-6 uppercase">
                    We Build <span className="text-purple-500">Digital legacies</span>
                </h2>
                <div className="w-20 h-1 bg-purple-600 mb-8"></div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gray-400 text-lg space-y-6"
            >
                <p>
                    Har project hamare liye ek naya challenge hai. Hum sirf design nahi karte, hum business problems ko solve karte hain digital medium ke through.
                </p>
                <p>
                    Hamari team ka har member apne field mein expert hai, jo aapke vision ko reality mein badalne ke liye din-raat kaam karta hai.
                </p>
            </motion.div>
        </div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section className="max-w-7xl mx-auto py-32 px-6">
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div className="max-w-lg">
            <h2 className="text-5xl font-bold mb-4 tracking-tighter uppercase italic">Meet the Minds</h2>
            <p className="text-gray-400">The collective force behind our innovation.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {team.map((member, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }} 
              className="relative group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-[35px] aspect-[4/5] bg-neutral-900 shadow-2xl">
                <img src={member.img} alt={member.name} className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                <div className="absolute bottom-8 left-8">
                   <h4 className="text-2xl font-bold tracking-tight">{member.name}</h4>
                   <p className="text-purple-500 text-sm font-mono uppercase tracking-widest mt-1">{member.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;