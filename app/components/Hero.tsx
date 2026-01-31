import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

type HeroProps = {
  name?: string;
  text?: string;
};

const Hero: React.FC<HeroProps> = ({
  name = "Abidemi",
  text = "I build clean, responsive, and emotionally engaging digital experiences. Every pixel, every line of code, and every interaction is designed to make users feel at home on the web - warmly.",
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
  };

  return (
    <header className="relative overflow-hidden bg-gray-950 text-white min-h-[70vh] flex items-center justify-center py-20 px-6">
      {/* Dynamic Background Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-lime-400/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 via-lime-300 to-sky-400 bg-clip-text text-transparent">
            {name}
          </span>{" "}
          <motion.span
            animate={{ rotate: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="inline-block"
          >
            👋
          </motion.span>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-10 max-w-3xl mx-auto font-light tracking-wide bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
        >
          {text}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-6">
          <Link
            to="/projects"
            className="group relative px-8 py-4 bg-blue-600 text-white font-bold rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            <span className="relative z-10 transition-colors group-hover:text-blue-50">View Projects</span>
            <div className="absolute inset-0 bg-blue-500 translate-y-full transition-transform group-hover:translate-y-0" />
          </Link>

          <Link
            to="/contact"
            className="px-8 py-4 border-2 border-blue-500/50 text-blue-400 font-bold rounded-xl transition-all hover:bg-blue-500/10 hover:border-blue-500 hover:scale-105"
          >
            Contact Me
          </Link>
        </motion.div>
      </motion.div>
    </header>
  );
};

export default Hero;
