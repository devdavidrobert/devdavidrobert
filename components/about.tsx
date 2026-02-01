"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

// Import brand icons from react-icons
import {
  SiSpotify,
  SiApplemusic,
  SiAmazonmusic,
  SiYoutubemusic,
  SiYoutube,
} from "react-icons/si";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[53rem] text-center leading-7 sm:leading-8 sm:mb-40 scroll-mt-28 w-full mx-auto px-4 sm:px-6 md:px-8"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <div className="max-w-[42rem] mx-auto">
        <p className="mb-5 text-sm sm:text-base md:text-lg text-gray-700 dark:text-white/80 font-serif">
          I’m <span className="font-medium text-gray-900 dark:text-white">David Robert</span>, a passionate{" "}
          <span className="font-medium text-primary-600 dark:text-primary-400">Christian music artist</span> 🎶 and aspiring software engineer. As a worship leader and contemporary Christian musician from Kenya, I create heartfelt music that draws people closer to Jesus, blending uplifting melodies with Scripture-inspired lyrics.
        </p>

        <p className="mb-5 text-sm sm:text-base md:text-lg text-gray-700 dark:text-white/80 font-serif">
          With a degree in{" "}
          <span className="font-medium text-gray-900 dark:text-white">Management</span> from the University of Nairobi, I built a strong foundation as a Systems and Process Officer in the retail industry. My passion for technology then led me to pursue{" "}
          <span className="font-medium text-primary-600 dark:text-primary-400">software engineering</span> at Holberton School, where I’m mastering{" "}
          <span className="font-medium text-gray-900 dark:text-white">Python, Java, C++, and JavaScript</span>. What I love most about programming is tackling complex challenges and designing efficient solutions. My expertise spans credit analysis, management, and customer service, complemented by technical skills in web development and database management (SQL/NoSQL).
        </p>

        <p className="mb-6 text-sm sm:text-base md:text-lg text-gray-700 dark:text-white/80 font-serif">
          <span className="italic">When I’m not coding or working</span>, you’ll find me producing worship music (using tools like Logic Pro and MainStage), researching industry topics as a freelance writer, or diving deeper into continuous learning — currently exploring Scrum, Kanban, and emotional intelligence to thrive in collaborative environments.
        </p>

        <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-white/80 font-serif mb-6">
          I’m excited to blend my analytical background with my growing tech skills in a{" "}
          <span className="font-medium text-gray-900 dark:text-white">software development role</span>, while continuing to share uplifting Christian music.
        </p>

        <div className="mt-8 text-left sm:text-center">
          <h4 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3">
            Listen to my music:
          </h4>
          <ul className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-white/80 inline-block">
            <li className="flex items-center justify-start sm:justify-center gap-3">
              <SiSpotify className="text-green-500 text-xl flex-shrink-0" />
              <a
                href="https://open.spotify.com/artist/7Kn1T1LHydUyIm6mL8h5GC?si=3vm8UbkDTxeOxiuyW7nwpA"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Spotify
              </a>
            </li>

            <li className="flex items-center justify-start sm:justify-center gap-3">
              <SiApplemusic className="text-pink-500 text-xl flex-shrink-0" />
              <a
                href="https://music.apple.com/ke/artist/david-robert/1869321904"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Apple Music
              </a>
            </li>

            <li className="flex items-center justify-start sm:justify-center gap-3">
              <SiAmazonmusic className="text-indigo-600 text-xl flex-shrink-0" />
              <a
                href="https://music.amazon.com/artists/B0GK7M8FXD/david-robert?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_FZrpG5cmAmqmiqSKPbgbHXo8o"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Amazon Music
              </a>
            </li>

            <li className="flex items-center justify-start sm:justify-center gap-3">
              <SiYoutubemusic className="text-red-500 text-xl flex-shrink-0" />
              <a
                href="https://music.youtube.com/channel/UCEWgsA_BGgPXB7_WnUbj4oA?si=Gkn2J0DPanLBDwpf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                YouTube Music
              </a>
            </li>

            <li className="flex items-center justify-start sm:justify-center gap-3">
              <SiYoutube className="text-red-600 text-xl flex-shrink-0" />
              <a
                href="https://youtube.com/@davidrobertofficial?si=7OMcSwrtl917Gqdn"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                YouTube Channel
              </a>
            </li>
          </ul>

          <p className="mt-8 text-sm sm:text-base text-gray-700 dark:text-white/80">
            📩 Contact:{" "}
            <a
              href="mailto:devdavidrobert@gmail.com"
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              devdavidrobert@gmail.com
            </a>
          </p>
        </div>
      </div>
    </motion.section>
  );
}