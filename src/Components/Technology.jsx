import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Icons import check karein
import { Users, Cpu, Clock, IndianRupee } from 'lucide-react';

const Technology = () => {
  const [activeTab, setActiveTab] = useState('Frontend');
 
  const technologies = [
    { name: 'HTML 5', icon: 'https://skillicons.dev/icons?i=html', type: 'Frontend' },
    { name: 'React', icon: 'https://skillicons.dev/icons?i=react', type: 'Frontend' },
    { name: 'CSS 3', icon: 'https://skillicons.dev/icons?i=css', type: 'Frontend' },
    { name: 'Angular', icon: 'https://skillicons.dev/icons?i=angular', type: 'Frontend' },
    { name: 'TS', icon: 'https://skillicons.dev/icons?i=typescript', type: 'Frontend' },
    { name: 'Vue.js', icon: 'https://skillicons.dev/icons?i=vue', type: 'Frontend' },
    { name: 'Bootstrap', icon: 'https://skillicons.dev/icons?i=bootstrap', type: 'Frontend' },
    { name: 'Next.js', icon: 'https://skillicons.dev/icons?i=nextjs', type: 'Frontend' },
    { name: 'Tailwind', icon: 'https://skillicons.dev/icons?i=tailwind', type: 'Frontend' },
    { name: 'php', icon: 'https://skillicons.dev/icons?i=php', type: 'Backend' },
    { name: 'Node.js', icon: 'https://skillicons.dev/icons?i=nodejs', type: 'Backend' },
    { name: 'Python', icon: 'https://skillicons.dev/icons?i=python', type: 'Backend' },
    { name: 'Django', icon: 'https://skillicons.dev/icons?i=django', type: 'Backend' },
    { name: 'Express', icon: 'https://skillicons.dev/icons?i=express', type: 'Backend' },
    { name: 'Ruby on Rails', icon: 'https://skillicons.dev/icons?i=rails', type: 'Backend' },
    { name: 'dotnet', icon: 'https://skillicons.dev/icons?i=dotnet', type: 'Backend' },
    { name: 'Java', icon: 'https://skillicons.dev/icons?i=java', type: 'Backend' },
    { name: 'Laravel', icon: 'https://skillicons.dev/icons?i=laravel', type: 'Backend' }, 
    { name: 'MongoDB', icon: 'https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg', type: 'DataBase' },
    { name: 'PostgreSQL', icon: 'https://cdn.worldvectorlogo.com/logos/postgresql.svg', type: 'DataBase' },
    { name: 'MySQL', icon: 'https://cdn.worldvectorlogo.com/logos/mysql-6.svg', type: 'DataBase' },
    { name: 'Redis', icon: 'https://cdn.worldvectorlogo.com/logos/redis.svg', type: 'DataBase' },
    { name: 'Firebase', icon: 'https://cdn.worldvectorlogo.com/logos/firebase-1.svg', type: 'DataBase' },
    { name: 'SQLite', icon: 'https://skillicons.dev/icons?i=sqlite', type: 'DataBase' },
    { name: 'VS Code', icon: 'https://skillicons.dev/icons?i=vscode', type: 'Tools' },
    { name: 'Git', icon: 'https://skillicons.dev/icons?i=git', type: 'Tools' },
    { name: 'Docker', icon: 'https://skillicons.dev/icons?i=docker', type: 'Tools' },
    { name: 'Kubernetes', icon: 'https://skillicons.dev/icons?i=kubernetes', type: 'Tools' },
    { name: 'eclipse', icon: 'https://skillicons.dev/icons?i=eclipse', type: 'Tools' },
    { name: 'aws', icon: 'https://skillicons.dev/icons?i=aws', type: 'Tools' },
  ];

  const tabs = ['Frontend', 'Backend', 'DataBase', 'Tools'];

  // Why Choose Us Data
  const features = [
    { title: "Expert Team", icon: <Users size={32} />, desc: "We Have Skilled Developers And Technology Experts Who Deliver High-Quality Software Solutions" },
    { title: "Modern Technology", icon: <Cpu size={32} />, desc: "We Use The Latest Tools And Technologies To Create Fast, Secure, And Scalable Applications." },
    { title: "On Time Deliver", icon: <Clock size={32} />, desc: "We Value Your Time And Always Strive To Deliver Projects On Schedule." },
    { title: "Affordable Pricing", icon: <IndianRupee size={32} />, desc: "Quality Software Doesn't Have To Be Expensive. We Offer Competitive And Transparent Pricing." }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 px-6 font-sans">
      
      {/* --- TECHNOLOGY SECTION --- */}
      <section className="max-w-6xl mx-auto text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-10">
          Our <span className="text-purple-400">Technology</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {tabs.map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2 rounded-full text-sm font-bold border transition-all duration-300 ${
                activeTab === tab 
                ? 'bg-purple-500 text-black border-purple-500' 
                : 'border-gray-800 text-gray-400 hover:border-purple-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence mode='popLayout'>
            {technologies
              .filter(tech => tech.type === activeTab)
              .map((tech) => (
                <motion.div 
                  key={tech.name} // Unique key
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="relative group h-64 flex flex-col items-center justify-center p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 hover:border-purple-500/40 transition-all duration-700"
                >
                  <div className="relative w-32 h-32 flex items-center justify-center mb-4 bg-gradient-to-br from-purple-300/10 to-transparent rounded-2xl border border-white/10 p-5 overflow-hidden transition-all duration-500 shadow-2xl z-10">
                    <img 
                      src={tech.icon} 
                      alt={tech.name} 
                      className="w-full h-full z-20 object-contain transition-transform duration-500 group-hover:scale-110" 
                    />
                  </div>
                  <span className="text-gray-500 group-hover:text-white text-lg font-bold transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="max-w-7xl mx-auto py-16 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">Why Choose Us</h2>
          <p className="text-gray-400 italic">We Provide Excellent Service And Customer Satisfaction.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((item, idx) => (
            <div key={item.title} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6 text-white group-hover:border-purple-500 group-hover:text-purple-400 transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Technology;