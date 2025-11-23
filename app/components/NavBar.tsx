import React, { useState } from "react";
import { NavLink } from "react-router";
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";

const NavBar = () => {
  {
    /* Nav styling */
  }
  const active = 'bg-gray-700 text-white  py-2 px-4 border border-blue-100 rounded font-semibold'
    // "text-blue-400 py-1 px-2 border border-blue-300 rounded font-semibold";
  const base = "transition hover:text-gray-300";

  const [menuOpen, setMenuOpen] = useState(false);

   //bg-gray-800
  return (
    <nav className="bg-gray-800 border-b border-gray-600 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg text-white font-bold"
        >
          <FaLaptopCode />
          <span className="">The Warmly Developer</span>
        </NavLink>

        {/*DESKTOP NAVIGATION*/}
        <div className="hidden md:flex items-center gap-6  ">
          <div className="space-x-4 text-sm text-white">
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/projects"
            >
              Projects
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/blog"
            >
              Blog
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/about"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/contact"
            >
              Contact
            </NavLink>
          </div>
        </div>
        {/**MOBILE MENU */}
        <div className="md:hidden flex">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-xl cursor-pointer"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-x-5 space-y-2 text-center ">
          
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/projects"
               onClick={() => setMenuOpen(false)}
            >
              Projects
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/blog"
               onClick={() => setMenuOpen(false)}
            >
              Blog
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/about"
               onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? active : base)}
              to="/contact"
               onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>
          </div>
        
      )}
    </nav>
  );
};

export default NavBar;
