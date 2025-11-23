import React from "react";
import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section className="mt-12 p-10 flex flex-col gap-8 md:flex-row items-center bg-gray-900">
      <img
        src="/images/profile1.jpg"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
      />

      <div>
        <h2 className="text-2xl font-bold text-white mb-2"> 👋 About Me</h2>
        <p className="text-gray-200 mb-4 max-w-4xl">
          Meet Abidemi, a self-taught and driven frontend developer with a keen
          eye for detail and passion for crafting fast, clean, scalable, and
          user-centric digital experiences. Through the Frontend Engineering
          Program at Altschool Africa, I refined my skills and expertise,
          empowering me to deliver high-quality solutions that exceed user
          expectations.
        </p>
        <Link
          to="/about"
          className="inline-block text-blue-400 hover:underline text-sm"
        >
          Learn More About Me
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
