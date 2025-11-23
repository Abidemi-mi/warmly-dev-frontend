import React from "react";

import type { Route } from "./+types/index";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import ProjectCard from "~/components/ProjectCard";
import { useState } from "react";
import Pagination from "~/components/Pagination";
import { AnimatePresence, motion } from "framer-motion";

// 

export const loader = async () => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`);

  if (!res.ok) {
    throw new Error("Failed to fetch Projects or Posts");
  }

  const json:StrapiResponse<StrapiProject> = await res.json();

  const projects = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
    image: item.image?.url
      ? `${item.image.url}`
      : "/images/no-image.png",
  }));

  return { projects };
};

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  //Category state
  const [selectedCategory, setSelectedCategory] = useState("All");

  //Pagination state & logic
  const [currentPage, setCurrentPage] = useState(1);
  const projectPerPage = 5;

  const { projects } = loaderData as { projects: Project[] };

  //Get unique Categories
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  //Filter projects based on category
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  //Calculate the index (pagination)
  const indexOfLastProject = currentPage * projectPerPage;
  const indexOfFirstProject = indexOfLastProject - projectPerPage;

  //Calculate total project
  const totalPages = Math.ceil(filteredProjects.length / projectPerPage);

  //Current projects in each page
  const currentProjectPage = filteredProjects.slice(
    indexOfFirstProject,
    indexOfLastProject
  );

  return (
    <>
      <h2 className="text-3xl text-white font-bold mb-5">🚀 Projects</h2>


         <p className="mb-2 text-sm text-gray-300">Click To View By Category </p>
      <div className="flex flex-wrap gap-2  mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1);
            }}
            className={`px-3 py-1 rounded cursor-pointer text-sm ${selectedCategory === category ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}`}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2 ">
          {currentProjectPage.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10">
        {" "}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
};

export default ProjectPage;
