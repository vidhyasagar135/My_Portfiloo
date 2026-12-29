import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import { ease } from "./motion";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

const Dashboard = () => {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Highlight the link for the section in the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((name) => {
      const el = document.getElementById(name.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm"
    >
      <div className="flex items-center justify-between px-6 md:px-8 py-4">
        <a href="#about" className="text-lg md:text-xl font-semibold text-gray-900">
          VIDHYA SAGAR VALAPADASU
        </a>

        <ul className="hidden md:flex gap-2 text-gray-700 font-medium">
          {links.map((name) => {
            const id = name.toLowerCase();
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative block px-3 py-1.5 transition-colors ${
                    active === id ? "text-blue-600" : "hover:text-blue-600"
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-blue-50"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{name}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden px-6 text-gray-700 font-medium"
          >
            {links.map((name) => (
              <li key={name}>
                <a
                  href={`#${name.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block py-3"
                >
                  {name}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="h-0.5 origin-left bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
      />
    </motion.nav>
  );
};

export default Dashboard;
