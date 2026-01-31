import React from "react";
import { motion } from "framer-motion";

const AboutPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const techStack = [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Full stack framework" },
    { name: "TypeScript", category: "Logic" },
    { name: "JavaScript", category: "Logic" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Framer Motion", category: "Animation" },
    { name: "Strapi", category: "Backend" },
    { name: "HTML", category: "Base" },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-5xl mx-auto px-6 py-20"
    >
      {/* Intro Section */}
      <motion.div
        variants={fadeInUp}
        className="flex flex-col-reverse md:flex-row items-center gap-12 mb-20"
      >
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Hello, I'm{" "}
            <span className="bg-gradient-to-r from-blue-400 to-lime-300 bg-clip-text text-transparent">
              Abidemi
            </span>{" "}
            👋
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            A passionate frontend developer who builds fast, accessible, and
            maintainable products that deliver seamless user experiences. My
            approach goes beyond visuals. I care deeply about performance,
            accessibility, and the small details that make users feel at home.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl" />
          <img
            src="/images/profile.jpg"
            alt="Abidemi"
            className="relative z-10 w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-gray-800 shadow-2xl"
          />
        </div>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        variants={fadeInUp}
        className="mb-20 grid md:grid-cols-3 gap-8 items-start"
      >
        <h2 className="text-3xl font-bold border-l-4 border-blue-500 pl-4">
          My Mission
        </h2>
        <div className="md:col-span-2">
          <p className="text-gray-300 text-lg leading-relaxed italic">
            To rewrite my story through code and continuous learning. Also, documenting
            my journey through real-world projects, sharing knowledge with the
            community, mentoring aspiring developers, and building impactful
            products that solve meaningful problems.
          </p>
        </div>
      </motion.div>

      {/* Tech Stack section */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-3xl font-bold mb-8">
          Built With Modern Technologies
        </h2>
        <div className="flex flex-wrap gap-4">
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ scale: 1.05, translateY: -2 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-blue-500/50 px-5 py-3 rounded-2xl flex flex-col transition-colors group"
            >
              <span className="text-white font-semibold group-hover:text-blue-400">
                {tech.name}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                {tech.category}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AboutPage;
