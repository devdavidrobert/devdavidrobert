"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaUser, FaCode, FaBriefcase, FaCertificate, FaEnvelope, FaLaptopCode, FaMusic } from "react-icons/fa";

const quickLinks = [
  {
    name: "About Me",
    href: "/about",
    description: "Learn about my background and journey",
    icon: FaUser,
    color: "from-blue-500 to-cyan-400",
  },
  // {
  //   name: "Projects",
  //   href: "/projects",
  //   description: "Explore my portfolio of work",
  //   icon: FaCode,
  //   color: "from-purple-500 to-pink-400",
  // },
  {
    name: "Skills",
    href: "/skills",
    description: "See my technical expertise",
    icon: FaLaptopCode,
    color: "from-green-500 to-emerald-400",
  },
  {
    name: "Music",
    href: "/music",
    description: "Listen to my Christian music",
    icon: FaMusic,
    color: "from-teal-500 to-cyan-400",
  },
  {
    name: "Experience",
    href: "/experience",
    description: "View my professional journey",
    icon: FaBriefcase,
    color: "from-orange-500 to-amber-400",
  },
  // {
  //   name: "Certifications",
  //   href: "/certifications",
  //   description: "Check my credentials",
  //   icon: FaCertificate,
  //   color: "from-red-500 to-rose-400",
  // },
  {
    name: "Contact",
    href: "/contact",
    description: "Get in touch with me",
    icon: FaEnvelope,
    color: "from-indigo-500 to-violet-400",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function QuickLinks() {
  return (
    <section className="mb-28 max-w-[53rem] w-full mx-auto px-4 sm:px-6 md:px-8">
      <motion.h2
        className="text-2xl sm:text-3xl font-bold text-center mb-8 font-display text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Explore My Portfolio
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {quickLinks.map((link) => (
          <motion.div key={link.href} variants={itemVariants}>
            <Link
              href={link.href}
              className="group block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:-translate-y-1"
            >
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <link.icon className="text-white text-xl" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 font-display group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {link.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {link.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

