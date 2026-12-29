import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiDownload } from "react-icons/fi";
import { fadeUp, stagger, ease } from "./motion";

import ProfilePhoto from "../assets/pp.jpeg";

const resumeUrl =
  "https://drive.google.com/file/d/1nZzjnGEpBP0jPrBTjDXaFymgVTyxTc_N/view?usp=sharing";

const roles = ["Full Stack Developer", "DSA Enthusiast", "Python Devolper"];

const socials = [
  { label: "GitHub", href: "https://github.com/vidhyasagar135", Icon: FaGithub, color: "hover:text-gray-900" },
  { label: "LeetCode", href: "https://leetcode.com/u/VIDHYASAGAR_999/", Icon: SiLeetcode, color: "hover:text-orange-500" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vidhya-sagar-valapadasu-60aa56301/", Icon: FaLinkedin, color: "hover:text-blue-700" },
  { label: "Email", href: "mailto:vvidhyasagar135@gmail.com", Icon: FaEnvelope, color: "hover:text-red-500" },
];

const blobs = [
  { className: "top-10 -left-20 bg-blue-300", x: [0, 60, 0], y: [0, 40, 0], duration: 12 },
  { className: "bottom-0 left-1/3 bg-purple-300", x: [0, -40, 0], y: [0, -50, 0], duration: 15 },
  { className: "top-20 -right-20 bg-pink-200", x: [0, -50, 0], y: [0, 60, 0], duration: 18 },
];

const LandingPage1 = () => {
  const [role, setRole] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2500);
    return () => clearInterval(id);
  }, [reduceMotion]);

  // 3D tilt that follows the mouse over the photo
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 });

  const handleMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - box.left) / box.width - 0.5);
    my.set((e.clientY - box.top) / box.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="about" className="relative overflow-hidden bg-gray-50 min-h-screen flex items-center scroll-mt-20">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className={`absolute w-72 h-72 rounded-full blur-3xl opacity-40 ${b.className}`}
          animate={{ x: b.x, y: b.y }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative max-w-7xl w-full mx-auto px-6 md:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT SECTION */}
          <motion.div className="max-w-xl" variants={stagger} initial="hidden" animate="show">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-sm bg-white text-gray-700 py-1.5 px-3 rounded-full ring-1 ring-black/5 shadow-sm"
            >
              <span className="text-base">{"</>"}</span>
              <span className="inline-block w-40 h-5 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={role}
                    className="block"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {roles[role]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]"
            >
              Building Digital
              <br className="hidden md:block" />{" "}
              <motion.span
                className="inline-block pb-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent"
                style={{ backgroundSize: "200% auto" }}
                animate={reduceMotion ? {} : { backgroundPosition: ["0% center", "200% center"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Experiences
              </motion.span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 text-gray-600 leading-relaxed">
  <span className="text-2xl font-bold text-gray-900">
    I'm Vidhya Sagar Valapadasu
  </span>
  , a passionate full-stack developer and DSA enthusiast with 300+ problems
  solved across online platforms. Ranked among the{" "}
  <span className="font-bold text-gray-900">
    Top 36.58% of LeetCode coders
  </span>
  , I am proficient in Python and Java and enjoy building innovative web
  applications and digital solutions.
</motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gray-900 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
              >
                View Resume
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                >
                  <FiDownload className="text-lg" />
                </motion.span>
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-7 flex items-center gap-6 text-2xl text-gray-600">
              {socials.map(({ label, href, Icon, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`transition-colors ${color}`}
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SECTION - PROFILE IMAGE */}
          <motion.div
            className="relative w-full flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <motion.div
              onPointerMove={handleMove}
              onPointerLeave={handleLeave}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="relative w-full max-w-[420px] h-[480px] md:h-[560px] rounded-3xl overflow-hidden bg-gray-200 shadow-2xl ring-1 ring-black/5"
            >
              <img
                src={ProfilePhoto}
                alt="Vidhya Sagar Profile"
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* OPEN TO WORK BADGE */}
            <div className="absolute bottom-6 left-20 z-10">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white/95 backdrop-blur rounded-xl shadow-lg ring-1 ring-black/5 px-4 py-3 flex items-center gap-2"
              >
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full bg-green-400 animate-ping motion-reduce:animate-none" />
                  <span className="relative w-2.5 h-2.5 rounded-full bg-green-500" />
                </span>
                <span className="text-sm font-medium text-gray-900 whitespace-nowrap">
                  Open to Work
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage1;
