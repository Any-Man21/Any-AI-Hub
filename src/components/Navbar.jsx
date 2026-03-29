import { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Services", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <div className="navbar bg-inherit relative">
      {/* --- Desktop & Mobile Header --- */}
      <div className="navbar-start">
        <div className="flex items-center gap-1 font-bold text-xl">
          <img className="w-10" src="./logo.png" alt="logo" /> Ai Hub
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal gap-10 px-1 text-lg">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end gap-5">
        <a className="btn bg-red-500 border-none rounded-full text-white hidden md:flex">
          Get in Touch
        </a>

        {/* Burger Icon (Visible only on mobile) */}
        <button
          className="flex md:hidden flex-col gap-1.5 z-50 p-2"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <div
            className={`w-6 h-0.5 bg-current transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-current transition-all ${isOpen ? "opacity-0" : ""}`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-current transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></div>
        </button>
      </div>

      {/* --- Mobile Slide-in Drawer --- */}

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={toggleMenu}
      ></div>

      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-(--bg) border-l border-(--border) z-40 md:hidden transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col p-8 gap-6 mt-16">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl font-medium border-b border-(--border) pb-2"
              onClick={toggleMenu}
            >
              {link.name}
            </a>
          ))}
          <a className="btn bg-red-500 border-none rounded-full text-white text-center mt-4">
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
