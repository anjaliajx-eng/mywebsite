import { motion } from "framer-motion";

const process = [
  {
    title: "Business-Centric Strategy",
    desc: "We start by understanding your goals, audience, and competition to build a measurable growth strategy.",
    icon: "💼",
  },
  {
    title: "Integrated IT & Digital Growth",
    desc: "We combine IT solutions with marketing strategies to build scalable digital systems.",
    icon: "📈",
  },
  {
    title: "Data-Driven Execution",
    desc: "We use real-time analytics to optimize campaigns and improve ROI across channels.",
    icon: "🗄️",
  },
  {
    title: "Performance & Transparency",
    desc: "Clear reporting and dashboards ensure full visibility into performance and growth.",
    icon: "👁️",
  },
  {
    title: "Innovation with Accountability",
    desc: "We use modern technologies while ensuring measurable and accountable results.",
    icon: "🚀",
  },
  {
    title: "Long-Term Growth Partnership",
    desc: "We focus on sustainable branding, lead generation, and long-term success.",
    icon: "🤝",
  },
];

export default function Process() {
  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-4">
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Our <span className="text-purple-400">Working Process</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-2xl mx-auto mt-4"
        >
          We follow a structured approach to deliver scalable IT and digital growth solutions.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {process.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05, y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-lg overflow-hidden"
          >
            {/* TOP TO BOTTOM HOVER EFFECT */}
            <div className="absolute top-0 left-0 w-full h-0 bg-gradient-to-b from-purple-500/30 via-pink-500/10 to-transparent group-hover:h-full transition-all duration-500"></div>

            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="text-3xl mb-4 w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d1d1d] transition-all duration-300 group-hover:bg-purple-500 group-hover:scale-110">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-400 transition">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}