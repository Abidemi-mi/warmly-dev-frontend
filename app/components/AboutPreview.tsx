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
          Meet Abidemi, a driven, self-taught frontend developer with a sharp
          eye for detail and a passion for building fast, clean, scalable, and
          user-focused digital experiences. Through the Frontend Engineering
          Program at AltSchool Africa, I honed my skills to deliver
          high-quality, real-world solutions that don’t just meet expectations —
          they raise the bar.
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
