import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/*Intro*/}
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <div>
          <h1 className="text-2xl font-bold">Hello, I'm Abidemi 👋</h1>
          <p className="text-gray-300 text-lg">
            A passionate frontend developer who builds fast, accessible, and
            maintainable products that deliver seamless user experiences. My
            approach goes beyond visuals. I care deeply about performance,
            accessibility, and the small details that make users feel at home. I
            believe great software is where creativity meets precision and
            that’s exactly where I thrive: turning concepts into interactive
            digital experiences.
          </p>
        </div>

        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-md"
        />
      </div>

      {/*Bio*/}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">Mission</h2>
        <p className="text-gray-300 leading-rekaxed">
          To rewrite my story through code and continuous learning. I’m also
          making it a mission documenting my journey through projects, sharing
          what I’ve learned with others, teaching and mentoring aspiring
          developers, and building impactful products that solve real-world
          problems.
        </p>
      </div>

      {/*Tech Stack*/}
      <h2 className="text-2xl font-semibold text-white mb-4">Technologies</h2>

      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "Vue",
          "HTML",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
