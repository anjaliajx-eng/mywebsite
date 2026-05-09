import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

// Assets Import
import webDevImg from "../assets/web-image.jpg";
import marketingImg from "../assets/digital-image.webp";
import uiuxImg from "../assets/UI:UX-image.jpg";
import appDevImg from "../assets/app-image.webp";
import softwareDevImg from "../assets/software-image.webp";

const servicesDetails = {
  'web-development': {
    title: 'Web Development',
    image: webDevImg,
    price: 'Starting from ₹15,000',
    description: 'We provide professional web development services specializing in custom React & Next.js sites that are visually appealing and optimized for performance.',
    features: ['Custom React & Next.js sites', 'Responsive Design', 'Fast Performance', 'SEO Optimized', 'Scalable Architecture'],
  },
  'digital-marketing': {
    title: 'Digital Marketing',
    image: marketingImg,
    price: 'Starting from ₹10,000/mo',
    description: 'We help businesses grow online through strategies that increase traffic, generate leads, and boost conversions.',
    features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'PPC Campaigns', 'Analytics & Reporting'],
  },
  'ui-ux-design': {
    title: 'UI/UX Design',
    image: uiuxImg,
    price: 'Starting from ₹8,000',
    description: 'We create intuitive and engaging UI/UX designs that enhance user experience with modern, user-friendly interfaces.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'User Testing', 'Design Systems'],
  },
  'app-development': {
    title: 'App Development',
    image: appDevImg,
    price: 'Starting from ₹25,000',
    description: 'We specialize in custom mobile app development for iOS, Android, and cross-platform solutions tailored to your business needs.',
    features: ['iOS Development', 'Android Development', 'Cross-platform Apps', 'Native Performance', 'App Store Optimization'],
  },
  'software-development': {
    title: 'Software Development',
    image: softwareDevImg,
    price: 'Custom Quote',
    description: 'We deliver scalable, secure, and high-performance software solutions that help businesses streamline operations.',
    features: ['Enterprise Solutions', 'Cloud Integration', 'API Development', 'Database Design', 'System Architecture'],
  }
};

const ServiceLayout = ({ service }) => {
  const textGradient = "bg-linear-to-r from-purple-400 via-indigo-400 to-purple-600";
  const cardGradient = "bg-linear-to-br from-purple-900/30 to-indigo-900/30";

  return (
    <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className={`text-5xl md:text-7xl font-extrabold capitalize ${textGradient} bg-clip-text text-transparent mb-6`}>
            {service.title}
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            {service.description}
          </p>
        </motion.div>

        {/* --- IMAGE SECTION (WAPIS ADD KIYA GAYA HAI) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16 flex justify-center"
        >
          <div className="relative group max-w-4xl w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              src={service.image}
              alt={service.title}
              className="relative w-full h-[300px] md:h-[450px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Pricing Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="mb-20 flex justify-center"
        >
          <div className="w-full max-w-4xl bg-linear-to-r from-purple-600/10 to-indigo-600/10 border border-purple-500/30 rounded-3xl p-8 md:p-10 text-center backdrop-blur-sm shadow-xl">
            <h3 className="text-purple-300 text-lg font-medium mb-2 uppercase tracking-widest">Investment</h3>
            <div className="text-4xl md:text-6xl font-black text-white mb-4">
              {service.price}
            </div>
            <button className="px-10 py-3 bg-linear-to-r from-purple-600 to-indigo-600 rounded-full font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all">
              Consult Now
            </button>
          </div>
        </motion.div>

        {/* Expertise Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center text-purple-400">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`${cardGradient} border border-purple-500/10 rounded-2xl p-6 text-center shadow-lg`}
              >
                <div className="text-3xl font-bold text-purple-500 mb-2">0{index + 1}</div>
                <p className="text-gray-200 font-medium">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// Main Component Logic (Same as before)
const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesDetails[serviceId];

  if (!service) {
    return (
      <div className="pt-32 min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold text-purple-500">Service Not Found</h1>
      </div>
    );
  }

  return <ServiceLayout service={service} />;
};

export default ServiceDetail;