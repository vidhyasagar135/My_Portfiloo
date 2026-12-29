
import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { fadeUp, stagger, reveal, ease } from "./motion";

const experiences = [
  {
    title: "Summer Internship Programme",
    company: "NIT Warangal",
    date: "May 2024 – July 2024",
    description:
      "Explored machine learning datasets and algorithms, and successfully completed an AI/ML-based image colorization project through collaborative teamwork.",
    tags: ["Machine Learning", "Python", "AI/ML"],
  },
  {
    title: "Centific 14-Day AI Hackathon",
    company: "Centific",
    date: "April 2026 – May 2026",
    description:
      "Developed an AI-powered Project Management Agent to assist project delivery managers in automating project planning, task tracking, progress monitoring, risk identification, and delivery coordination.",
    tags: [
      "Python",
      "Artificial Intelligence",
      "AI Agents",
      "LLMs",
      "Automation",
    ],
  },
  {
    title: "Research & Patent Publication",
    date: "2026",
    description:
      "Co-inventor of the published patent titled “Cognitive Blogging and Neural Information Retrieval System” (Application No. 202641119333 A, 2026).",
    tags: ["Research", "Patent", "Information Retrieval", "AI"],
    link: "https://drive.google.com/file/d/1H1-Ks_Qu5CQisicpXcrnFDu8_eqoLlEQ/view?usp=drivesdk",
    linkLabel: "View Published Patent",
  },
];

const education = [
  {
    title: "Intermediate (10+2)",
    company: "SR Junior College, Warangal",
    date: "2020 – 2022",
    score: "Percentage: 95.2%",
    tags: ["M.P.C"],
  },
  {
    title: "Bachelor of Computer Science",
    company: "SR University, Warangal",
    date: "2022 – 2026",
    score: "CGPA: 9.15",
    tags: [
      "Data Structures",
      "Algorithms",
      "Software Engineering",
      "Artificial Intelligence",
    ],
  },
];

function Timeline({ heading, icon, items, dot, from }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
  });

  return (
    <div>
      {/* Timeline heading */}
      <motion.div
        className="flex items-center gap-2 mb-6"
        variants={fadeUp}
        {...reveal}
      >
        <span className="text-xl">{icon}</span>
        <h3 className="text-lg font-semibold">{heading}</h3>
      </motion.div>

      {/* Timeline */}
      <div ref={ref} className="relative ml-4">
        {/* Background line */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-200" />

        {/* Animated progress line */}
        <motion.div
          style={{ scaleY }}
          className={`absolute left-0 top-0 bottom-0 w-0.5 origin-top ${dot}`}
        />

        {items.map((item) => (
          <div
            key={item.title}
            className="relative mb-10 pl-8 last:mb-0"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}
              className={`absolute -left-[11px] top-5 w-6 h-6 rounded-full border-4 border-white shadow ${dot}`}
            />

            {/* Timeline card */}
            <motion.div
              initial={{ opacity: 0, x: from }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 p-5 rounded-lg shadow-sm hover:shadow-xl transition-shadow"
            >
              {/* Title and date */}
              <div className="flex flex-wrap justify-between items-start gap-2">
                <h4 className="font-semibold text-gray-900">
                  {item.title}
                </h4>

                <span className="text-xs sm:text-sm bg-gray-200 rounded-full px-3 py-1 whitespace-nowrap">
                  {item.date}
                </span>
              </div>

              {/* Company */}
              {item.company && (
                <p className="text-sm text-blue-600 font-medium mt-1">
                  {item.company}
                </p>
              )}

              {/* Academic score */}
              {item.score && (
                <p className="text-sm text-gray-700 mt-2 font-medium">
                  {item.score}
                </p>
              )}

              {/* Description */}
              {item.description && (
                <p className="text-sm text-gray-700 mt-3 leading-relaxed">
                  {item.description}
                </p>
              )}

              {/* Patent document link */}
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  {item.linkLabel || "View Document"} ↗
                </a>
              )}

              {/* Skills and technologies */}
              <div className="flex flex-wrap gap-2 mt-4">
                {item.tags?.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.08 }}
                    className="text-xs bg-gray-200 px-3 py-1 rounded-full text-gray-700"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="px-6 py-16 bg-white overflow-hidden scroll-mt-20"
    >
      {/* Section heading */}
      <motion.div variants={stagger} {...reveal}>
        <motion.h2
          variants={fadeUp}
          className="text-center text-2xl sm:text-3xl font-bold"
        >
          Experience & Education
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-center text-gray-600 mt-2 mb-12 max-w-2xl mx-auto"
        >
          My professional journey, research contributions, and educational
          background that shaped my expertise in software development.
        </motion.p>
      </motion.div>

      {/* Two-column layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        <Timeline
          heading="Professional Experience & Research"
          icon="💼"
          items={experiences}
          dot="bg-blue-500"
          from={-40}
        />

        <Timeline
          heading="Education"
          icon="🎓"
          items={education}
          dot="bg-green-500"
          from={40}
        />
      </div>
    </section>
  );
}
