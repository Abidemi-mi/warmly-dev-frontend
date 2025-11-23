import React from "react";
import { Link } from "react-router";

type HeroProps = {
  name?: string;
  text?: string
};

const Hero:React.FC<HeroProps> = ({
  name = "[NAME]",
  text = "  I build clean, responsive, and emotionally engaging digital experiences. Every pixel, every line of code, and every interaction is designed to make users feel at home on the web - warmly."}) => {
  return (
    <header className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300">
      <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-lime-300 to-sky-400 
           bg-clip-text text-transparent 
">Hi, I'm {name} <span className="text-white">👋</span> </h2>
      <p className="text-lg  max-w-2xl mx-auto mb-6 bg-gradient-to-r from-white via-grey-200 to-sky-300 
           bg-clip-text text-transparent ">{text}</p>
      <div className="flex justify-center gap-4">
        <Link
          to="/projects"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition
            "
        >
          View Projects
        </Link>

        <Link
          to="/contact"
          className="border border-blue-500 text-blue-400 px-6 py-2 rounded hover:bg-blue-600 hover:text-white transition"
        >
          Contact Me
        </Link>
      </div>
    </header>
  );
};

export default Hero;
