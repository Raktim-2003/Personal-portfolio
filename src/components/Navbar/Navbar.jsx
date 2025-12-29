import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 px-[7vw] md:px-[10vw] lg:px-[15vw] transition-all duration-300 ${
        isScrolled
          ? "bg-[#050414] bg-opacity-60 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center py-5">
        {/* Logo */}
        <div className="text-xl font-bold text-white cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          Raktim<span className="text-[#8245ec]">/</span>Mondal
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Menu - Desktop */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons - Desktop */}
        <div className="hidden md:flex gap-5 text-gray-300 ml-6">
          <a
            href="https://github.com/Raktim-2003"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8245ec]"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/raktim-mondal-b44a0b256/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8245ec]"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="https://leetcode.com/u/raktim_dreams/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8245ec]"
          >
            <SiLeetcode size={22} />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#050414] bg-opacity-90 rounded-md shadow-md mt-2 py-4 text-center">
          <ul className="flex flex-col gap-4 text-gray-300">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex justify-center gap-6 mt-4">
              <a
                href="https://github.com/Raktim-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#8245ec]"
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/raktim-mondal-b44a0b256/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#8245ec]"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href="https://leetcode.com/u/raktim_dreams/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#8245ec]"
              >
                <SiLeetcode size={22} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
