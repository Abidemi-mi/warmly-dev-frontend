import React from "react";
import type { Route } from "./+types";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const ContactPage = ({ actionData }: Route.ComponentProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <div className="grid md:grid-cols-2 gap-16">
        {/* Left Side: Contact Info */}
        <motion.div variants={fadeInUp} className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Have a project in mind or just want to chat? Feel free to reach
              out. I'm always open to new opportunities and creative
              collaborations.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                <FaEnvelope size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">
                  Email Me
                </p>
                <p className="text-lg">abidemibashir.dev@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-4">
              Follow My Journey
            </p>
            <div className="flex gap-4">
              {[
                {
                  icon: <FaGithub />,
                  href: "https://www.github.com/Abidemi-mi",
                  name: "GitHub",
                },
                {
                  icon: <FaLinkedin />,
                  href: "https://www.linkedin.com/in/bashiru-abidemi-707834108?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
                  name: "LinkedIn",
                },
                {
                  icon: <FaTwitter />,
                  href: "https://x.com/abidemibashir?s=11",
                  name: "Twitter",
                },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, translateY: -2 }}
                  className="w-12 h-12 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500/50 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          variants={fadeInUp}
          className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 p-8 md:p-10 rounded-3xl shadow-xl"
        >
          <form
            action="https://formspree.io/f/mnnrywkw"
            method="post"
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-400 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="name"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-400 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="email"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-gray-400 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                name="subject"
                id="subject"
                required
                placeholder="How can I help?"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-gray-400 mb-2"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
