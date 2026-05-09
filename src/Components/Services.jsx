import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import webDevImg from "../assets/web-image.jpg";
import digitalMarketingImg from "../assets/digital-image.webp";
import uiuxImg from "../assets/UI:UX-image.jpg";
import appDevImg from "../assets/app-image.webp";
import softwareDevImg from "../assets/software-image.webp";

const services = [
  {
    title: "Web Development",
    desc: "We provide professional web development services that help businesses establish a strong online presence and achieve their digital goals. As a trusted web development company in Noida, India, we specialize in creating custom websites, e-commerce platforms, and web applications that are visually appealing, responsive, and optimized for performance.",
    img: webDevImg,
    path: "/services/web-development",
  },
  {
    title: "Digital Marketing",
    desc: "We help businesses grow online and reach their target audience through comprehensive digital marketing services. We specialize in strategies that increase traffic, generate leads, and boost conversions.",
    img: digitalMarketingImg,
    path: "/services/digital-marketing",
  },
  {
    title: "UI/UX Design",
    desc: "We create intuitive and engaging UI/UX designs that enhance user experience and drive business results with modern, user-friendly interfaces.",
    img: uiuxImg,
    path: "/services/ui-ux-design",
  },
  {
    title: "App Development",
    desc: "We specialize in custom mobile app development for iOS, Android, and cross-platform solutions tailored to your business needs.",
    img: appDevImg,
    path: "/services/app-development",
  },
  {
    title: "Software Development",
    desc: "We deliver scalable, secure, and high-performance software solutions that help businesses streamline operations and grow.",
    img: softwareDevImg,
    path: "/services/software-development",
  },
];

export default function Services() {
  return (
    <section className="bg-[#0f0f0f] text-white py-24 px-4">
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold bg-linear-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent"
        >
          Our Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mt-4 text-gray-400"
        >
          We offer a wide range of services designed to enhance your online presence and drive measurable results.
        </motion.p>
      </div>

      {/* Cards Container */}
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {services.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-[#161616] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center shadow-lg hover:shadow-purple-500/10"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-28 h-28 md:w-36 md:h-36 object-contain rounded-xl"
            />

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-sm md:text-base text-gray-400 mt-2 leading-relaxed">
                {item.desc}
              </p>

              <Link to={item.path}>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="mt-4 px-5 py-2 bg-purple-500 text-black rounded-full text-sm font-medium hover:bg-purple-400 transition"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}