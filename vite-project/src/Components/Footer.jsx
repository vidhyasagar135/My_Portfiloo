import React from "react";
import { motion } from "motion/react";
import { FaEnvelope, FaMapMarkerAlt, FaClock, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { fadeUp, stagger, reveal } from "./motion";

const email = "vvidhyasagar135@gmail.com";

const contacts = [
  { title: "Email", text: email, Icon: FaEnvelope, href: `mailto:${email}` },
  { title: "Location", text: "Warangal, Telangana", Icon: FaMapMarkerAlt },
  { title: "Response Time", text: "Within 24 hours", Icon: FaClock },
];

const socials = [
  { label: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/vidhya-sagar-valapadasu-60aa56301/" },
  { label: "GitHub", Icon: FaGithub, href: "https://github.com/vidhyasagar135" },
];

export default function Footer() {
  return (
    <section id="contact" className="bg-gray-50 py-20 px-4 text-center text-gray-900 scroll-mt-20">
      <motion.div className="max-w-2xl mx-auto mb-14" variants={stagger} {...reveal}>
        <motion.h2 variants={fadeUp} className="text-3xl font-semibold mb-3">
          Let's Work Together
        </motion.h2>
        <motion.p variants={fadeUp} className="text-gray-600">
          Ready to start your next project? I'd love to hear about your ideas
          and help bring them to life.
        </motion.p>
      </motion.div>

      <div className="flex justify-center">
        {/* Gradient border around the card */}
        <motion.div
          variants={fadeUp}
          {...reveal}
          className="w-full max-w-md rounded-2xl p-[2px] bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 shadow-xl"
        >
          <motion.div className="bg-white rounded-2xl p-8 md:p-10 text-left" variants={stagger} {...reveal}>
            <h3 className="text-2xl font-semibold mb-8">Get in Touch</h3>

            <div className="space-y-6">
              {contacts.map(({ title, text, Icon, href }) => (
                <motion.div key={title} variants={fadeUp}>
                  <motion.div whileHover={{ x: 8 }} className="flex items-center">
                    <div className="w-12 h-12 shrink-0 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 text-lg mr-4">
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium">{title}</h4>
                      {href ? (
                        <a href={href} className="text-gray-600 text-sm break-all hover:text-blue-600">
                          {text}
                        </a>
                      ) : (
                        <p className="text-gray-600 text-sm">{text}</p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <h4 className="mt-10 mb-4 font-medium">Connect on Social</h4>
            <div className="flex gap-4">
              {socials.map(({ label, Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, rotate: 8, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-900 hover:text-white transition-colors"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
