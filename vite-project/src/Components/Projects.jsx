
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "motion/react";

import LogoInvoice from "../assets/Logo_invoice.png";
import Gitlogo from "../assets/git_logo.png";
import weather from "../assets/Weather_logo.png";

import { fadeUp, stagger, reveal, ease } from "./motion";

const projects = [
  {
    title: "BillSync – Centralized Digital Billing Solution",
    description:
      "A customizable React-based invoice generator for startups and businesses, featuring dynamic billing, automated tax calculations, and PDF exports. Inspired by recent tax evasion investigations, it envisions centralized digital billing to improve transaction transparency, reduce sales underreporting, and strengthen tax compliance.",
    tags: ["React", "MongoDB", "Node.js"],
    badge: "Featured",
    category: "Web Apps",
    image: LogoInvoice,
    links: [
      {
        label: "Code",
        href: "https://github.com/vidhyasagar135/Invoice_gen",
      },
    ],
    research: [
      {
        label: "Research Article",
        href: "https://timesofindia.indiatimes.com/city/hyderabad/i-t-probe-into-hyd-biryani-joints-blows-lid-off-multi-crore-tax-evasion-scam-across-india/articleshow/128522871.cms",
      },
    ],
  },
  {
    title: "Discover & Save Top GitHub Profiles",
    description:
      "Explore a curated collection of standout GitHub profiles showcasing innovative projects, clean code, and community impact. Perfect for finding inspiration, collaborators, or role models in the developer world.",
    tags: ["React.js", "MongoDB", "Node.js"],
    badge: "Popular",
    category: "Web Apps",
    image: Gitlogo,
    links: [],
  },
  {
    title: "Weather Dashboard",
    description:
      "A responsive weather application with location-based forecasts, interactive maps, weather alerts, and detailed analytics. Integrates multiple weather APIs for accuracy.",
    tags: ["HTML", "CSS", "JavaScript"],
    badge: "New",
    category: "Web Apps",
    image: weather,
    links: [
      {
        label: "Code",
        href: "https://github.com/vidhyasagar135/API_WEATHER",
      },
    ],
  },
];

const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];

function ProjectCard({ project }) {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);

  const spotlight = useMotionTemplate`
    radial-gradient(
      260px circle at ${x}px ${y}px,
      rgba(59,130,246,0.15),
      transparent 80%
    )
  `;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.45, ease }}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - box.left);
        y.set(event.clientY - box.top);
      }}
      className="group relative rounded-xl overflow-hidden bg-white shadow hover:shadow-2xl transition-shadow"
    >
      {/* Spotlight effect */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      />

      {/* Project image */}
      <div className="bg-gray-200 h-48 overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
        />
      </div>

      {/* Project details */}
      <div className="relative z-20 p-5">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="font-semibold text-lg group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>

          {project.badge && (
            <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">
              {project.badge}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 mb-4">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 rounded-md text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex flex-wrap gap-4 text-sm">
          {project.links?.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {link.label} →
            </motion.a>
          ))}

          {project.research?.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              {item.label} ↗
            </motion.a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <section
      id="projects"
      className="py-16 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Section heading */}
        <motion.div variants={stagger} {...reveal}>
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-bold text-center mb-3"
          >
            Featured Projects
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-center text-gray-600 mb-10"
          >
            A selection of my recent work showcasing different technologies
            and problem-solving approaches.
          </motion.p>
        </motion.div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              whileTap={{ scale: 0.93 }}
              aria-pressed={selected === category}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 transition-colors ${
                selected === category
                  ? "text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              {selected === category && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-lg bg-gray-900"
                />
              )}

              <span className="relative z-10">{category}</span>
            </motion.button>
          ))}
        </div>

        {/* Project cards */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
