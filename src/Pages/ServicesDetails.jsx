import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

import webDevImg from "../assets/web-image.jpg";
import marketingImg from "../assets/digital-image.webp";
import uiuxImg from "../assets/UI:UX-image.jpg";
import appDevImg from "../assets/app-image.webp";
import softwareDevImg from "../assets/software-image.webp";

const servicesDetails = {
  'web-development': {
    title: 'Web Development',
    image: webDevImg,
    description: 'We provide professional web development services that help businesses establish a strong online presence and achieve their digital goals. As a trusted web development company in Noida, India, we specialize in creating custom websites, e-commerce platforms, and web applications that are visually appealing, responsive, and optimized for performance.',
    features: ['Custom React & Next.js sites', 'Responsive Design', 'Fast Performance', 'SEO Optimized', 'Scalable Architecture'],
    type: 'web'
  },
  'digital-marketing': {
    title: 'Digital Marketing',
    image: marketingImg,
    description: 'We help businesses grow online and reach their target audience through comprehensive digital marketing services. We specialize in strategies that increase traffic, generate leads, and boost conversions.',
    features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'PPC Campaigns', 'Analytics & Reporting'],
    type: 'marketing'
  },
  'ui-ux-design': {
    title: 'UI/UX Design',
    image: uiuxImg,
    description: 'We create intuitive and engaging UI/UX designs that enhance user experience and drive business results with modern, user-friendly interfaces.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'User Testing', 'Design Systems'],
    type: 'design'
  },
  'app-development': {
    title: 'App Development',
    image: appDevImg,
    description: 'We specialize in custom mobile app development for iOS, Android, and cross-platform solutions tailored to your business needs.',
    features: ['iOS Development', 'Android Development', 'Cross-platform Apps', 'Native Performance', 'App Store Optimization'],
    type: 'app'
  },
  'marketing': {
    title: 'Digital Marketing',
    image: marketingImg,
    description: 'We help businesses grow online and reach their target audience through comprehensive digital marketing services. We specialize in strategies that increase traffic, generate leads, and boost conversions.',
    features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'PPC Campaigns', 'Analytics & Reporting'],
    type: 'marketing'
  },
  'software-development': {
    title: 'Software Development',
    image: softwareDevImg,
    description: 'We deliver scalable, secure, and high-performance software solutions that help businesses streamline operations and grow.',
    features: ['Enterprise Solutions', 'Cloud Integration', 'API Development', 'Database Design', 'System Architecture'],
    type: 'software'
  }
};

// ===== WEB DEVELOPMENT DESIGN =====
const WebDevLayout = ({ service }) => (
  <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20">
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent mb-4">
          {service.title}
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          {service.description}
        </p>
      </motion.div>

      {/* Service Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-20"
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-96 object-cover rounded-3xl shadow-2xl shadow-blue-500/30 border border-blue-500/20"
        />
      </motion.div>

      {/* Tech Stack Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">Our Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-2xl p-6 hover:border-blue-400 transition text-center"
            >
              <div className="text-4xl font-bold text-blue-400 mb-3">{index + 1}</div>
              <p className="text-gray-300">{feature}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-lg font-bold hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30">
          Start Your Web Project
        </button>
      </motion.div>
    </div>
  </div>
);

// ===== DIGITAL MARKETING DESIGN =====
const MarketingLayout = ({ service }) => (
  <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20">
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent mb-4">
          {service.title}
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          {service.description}
        </p>
      </motion.div>

      {/* Service Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-20"
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-96 object-cover rounded-3xl shadow-2xl shadow-orange-500/30 border border-orange-500/20"
        />
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold mb-12 text-center text-orange-400">Our Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {service.features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-2xl p-6 text-center cursor-pointer"
            >
              <div className="text-5xl font-bold text-orange-400 mb-2">
                {index + 1}
              </div>
              <p className="text-gray-300 text-sm">{feature}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-lg font-bold hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-500/30">
          Boost Your Growth
        </button>
      </motion.div>
    </div>
  </div>
);

// ===== UI/UX DESIGN DESIGN =====
const DesignLayout = ({ service }) => (
  <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20">
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent mb-4">
          {service.title}
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          {service.description}
        </p>
      </motion.div>

      {/* Service Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-20"
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-96 object-cover rounded-3xl shadow-2xl shadow-purple-500/30 border border-purple-500/20"
        />
      </motion.div>

      {/* Design Principles Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold mb-12 text-center text-purple-400">Design Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.08, rotate: 2 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 p-8 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition duration-300"></div>
              <div className="relative">
                <div className="text-3xl font-bold text-purple-300 mb-2">0{index + 1}</div>
                <p className="text-gray-300 font-semibold">{feature}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-lg font-bold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/30">
          Create Something Beautiful
        </button>
      </motion.div>
    </div>
  </div>
);

// ===== APP DEVELOPMENT DESIGN =====
const AppLayout = ({ service }) => (
  <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20">
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">
          {service.title}
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          {service.description}
        </p>
      </motion.div>

      {/* Service Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-20 flex justify-center"
      >
        <div className="relative w-full max-w-md">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-[3rem] p-3 border border-green-500/30"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-96 object-cover rounded-[2.5rem]"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Features as Steps */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold mb-12 text-center text-green-400">Platform Features</h2>
        <div className="space-y-4">
          {service.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/20 rounded-xl p-4 hover:border-green-400 transition"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/30 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 font-bold">✓</span>
              </div>
              <p className="text-gray-300">{feature}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-lg font-bold hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg shadow-green-500/30">
          Build Your App
        </button>
      </motion.div>
    </div>
  </div>
);

// ===== SOFTWARE DEVELOPMENT DESIGN =====
const SoftwareLayout = ({ service }) => (
  <div className="pt-32 min-h-screen bg-black text-white px-4 md:px-10 pb-20">
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-600 bg-clip-text text-transparent mb-4">
          {service.title}
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          {service.description}
        </p>
      </motion.div>

      {/* Service Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-20"
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-96 object-cover rounded-3xl shadow-2xl shadow-indigo-500/30 border border-indigo-500/20"
        />
      </motion.div>

      {/* Workflow Process */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold mb-12 text-center text-indigo-400">Development Process</h2>
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 transform -translate-x-1/2"></div>

          <div className="space-y-8">
            {service.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-6 ${index % 2 === 1 ? 'flex-row-reverse md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div className={`bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-xl p-6 text-center md:text-left ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                    <p className="text-gray-300">{feature}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-black shadow-lg shadow-indigo-500/50 z-10"
                >
                  <span className="text-white font-bold">{index + 1}</span>
                </motion.div>
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <button className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full text-lg font-bold hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-indigo-500/30">
          Start Development
        </button>
      </motion.div>
    </div>
  </div>
);

// Main Component
const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesDetails[serviceId];

  if (!service) {
    return (
      <div className="pt-32 min-h-screen bg-black text-white px-10 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-red-500">Service not found</h1>
      </div>
    );
  }

  // Render different layouts based on service type
  switch (service.type) {
    case 'web':
      return <WebDevLayout service={service} />;
    case 'marketing':
      return <MarketingLayout service={service} />;
    case 'design':
      return <DesignLayout service={service} />;
    case 'app':
      return <AppLayout service={service} />;
    case 'software':
      return <SoftwareLayout service={service} />;
    default:
      return <WebDevLayout service={service} />;
  }
};

export default ServiceDetail;