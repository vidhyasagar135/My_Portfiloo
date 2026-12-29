
import React from "react";
import { motion } from "motion/react";
import "devicon/devicon.min.css";
import { fadeUp, stagger, reveal } from "./motion";

const techStack = [
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "Core Java", icon: "devicon-java-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "SQL", icon: "devicon-mysql-plain colored" },
  { name: "C", icon: "devicon-c-plain colored" },
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "React.js", icon: "devicon-react-original colored" },
  { name: "Git", icon: "devicon-git-plain colored" },
  { name: "Express.js", icon: "devicon-express-original" },
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "n8n AI Agents", icon: "devicon-n8n-plain-wordmark colored" },
  { name: "UI/UX Designing", icon: "devicon-figma-plain colored" },
];

const pop = {
  hidden: {
    opacity: 0,
    scale: 0.6,
    y: 30,
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 16,
    },
  },
};

export default function Technologies() {
  return (
    <section
      id="skills"
      className="bg-gray-50 py-16 px-6 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          className="text-center mb-12"
          variants={stagger}
          {...reveal}
        >
          <motion.span
            variants={fadeUp}
            className="block text-sm font-semibold uppercase tracking-widest text-blue-600"
          >
            My Technical Skills
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-gray-900 mt-3"
          >
            Technologies I Work With
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-500 mt-4 max-w-2xl mx-auto"
          >
            A collection of programming languages, frameworks and tools I use
            to build modern web applications and software solutions.
          </motion.p>
        </motion.div>

        {/* Technology Cards */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 md:gap-7"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.06,
              },
            },
          }}
          {...reveal}
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={pop}
            >
              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="group flex flex-col items-center justify-center min-h-[140px] rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-[box-shadow,border-color] cursor-pointer"
              >
                <i
                  className={`${tech.icon} text-4xl md:text-5xl group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300`}
                  aria-hidden="true"
                />

                <span className="mt-4 text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors text-center">
                  {tech.name}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
