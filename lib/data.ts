import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import gryntorImg from "@/assets/images/gryntor.png";
import kenafricbevImg from "@/assets/images/kenafricbev.png";
import powerupImg from "@/assets/images/powerup.png";
import kbblVideosImg from "@/assets/images/kbbl-videos.png";
import deolaImg from "@/assets/images/deola.png";
import kchobwImg from "@/assets/images/kchobw.png";

export const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Projects",
    href: "/projects",
  },
  {
    name: "Skills",
    href: "/skills",
  },
  {
    name: "Experience",
    href: "/experience",
  },
  // {
  //   name: "Certifications",
  //   href: "/certifications",
  // },
  {
    name: "Contact",
    href: "/contact",
  },
  {
    name: "Music",
    href: "/music",
  },
] as const;

export const experiencesData = [
  {
    title: "Sales Analyst",
    location: "Kenafric Industries Ltd, Nairobi County, Kenya",
    description:
      "Compile, analyze, and report sales data to provide actionable insights. Monitor competitive activity, customer trends, and market dynamics. Forecast demand, revenue, and expenses to guide sales strategies.",
    icon: React.createElement(CgWorkAlt),
    date: "November 2024 - Present",
  },
  {
    title: "Software Engineering Student",
    location: "alx_africa",
    description:
      "Mastering Python, Java, C++, and JavaScript, with a focus on data structures, algorithms, and web development (HTML, CSS). Applying Scrum and Kanban methodologies for efficient project workflows.",
    icon: React.createElement(LuGraduationCap),
    date: "August 2023 - Present",
  },
  {
    title: "Online Writer",
    location: "Self Employed",
    description:
      "Research industry-related topics using online sources, interviews, and studies. Write, proofread, and edit research papers and blog posts, ensuring consistency in style and tone.",
    icon: React.createElement(CgWorkAlt),
    date: "December 2019 - Present",
  },
  {
    title: "Credit Analyst",
    location: "Bboxx, Nairobi County, Kenya",
    description:
      "Analyzed customer repayment patterns to assess credit quality. Prepared daily, weekly, and monthly portfolio performance reports. Supported business decisions with data-driven insights.",
    icon: React.createElement(CgWorkAlt),
    date: "January 2024 - November 2024",
  },
  {
    title: "Systems and Process Officer",
    location: "Bboxx, Nairobi County, Kenya",
    description:
      "Designed process frameworks and supported field staff in implementation. Collaborated with cross-functional teams to troubleshoot issues and conducted system reviews to improve efficiencies.",
    icon: React.createElement(CgWorkAlt),
    date: "May 2022 - January 2024",
  },
  {
    title: "Shop Manager",
    location: "Bboxx, Kisii, Kisii County, Kenya",
    description:
      "Managed daily shop operations, including stock, petty cash, and customer service. Liaised with retail teams to ensure smooth operations and customer satisfaction.",
    icon: React.createElement(CgWorkAlt),
    date: "February 2021 - May 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Gryntor Technologies",
    description:
      "Enterprise website for a technology solutions company in Kenya. Features modern UI design, responsive layout, service showcases, and contact integration. Built with focus on performance, SEO optimization, and professional brand presentation.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    imageUrl: gryntorImg,
    githubUrl: "",
    demoUrl: "https://www.gryntor.com"
  },
  {
    title: "Kenafric Beverages & Bottling",
    description:
      "Corporate website for Kenya's leading beverage company and makers of Steam Energy Drink. Features dynamic hero sections, product showcases, business partnership information, career opportunities, and multi-media integration including promotional videos.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    imageUrl: kenafricbevImg,
    githubUrl: "",
    demoUrl: "https://www.kenafricbev.com"
  },
  {
    title: "Steam Energy Spin & Win Quiz",
    description:
      "Interactive gamified quiz application for Steam Energy Drink promotional campaigns. Features a spin-the-wheel mechanic, trivia questions, prize distribution system, and social media integration for engagement and brand awareness.",
    tags: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    imageUrl: powerupImg,
    githubUrl: "",
    demoUrl: "https://powerupgameon.vercel.app"
  },
  {
    title: "KBBL Educational Video Platform",
    description:
      "Bilingual video interface for watching promotional and educational content. Supports English and Kiswahili languages, features clean UX design, video player integration, and mobile-responsive layout for optimal viewing experience.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Video.js"],
    imageUrl: kbblVideosImg,
    githubUrl: "",
    demoUrl: "https://kbbl-learn-more-videos.vercel.app"
  },
  {
    title: "Deola Digital Solutions",
    description:
      "Website recovery, redesign and hosting for a digital marketing agency in Kenya. Complete overhaul featuring modern design, service pages, portfolio showcases, contact forms, and SEO optimization to improve online presence and lead generation.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    imageUrl: deolaImg,
    githubUrl: "",
    demoUrl: "https://www.deoladigitalsolutions.com"
  },
  // {
  //   title: "Kisii County House of Bishops Welfare",
  //   description:
  //     "Organizational website for KCHOBW, championing the welfare of bishops in Kisii County. Features mission & vision showcases, core values, program pillars, bishop profiles, and contact integration. Built with modern UI, smooth animations, and responsive design.",
  //   tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
  //   imageUrl: kchobwImg,
  //   githubUrl: "",
  //   demoUrl: "https://www.houseofbishopskisii.org"
  // }
] as const;

export const skillsData = {
  "Frontend": [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "JavaScript", level: 95 },
    { name: "HTML/CSS", level: 90 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Framer Motion", level: 75 },
    { name: "Redux", level: 80 }
  ],
  "Backend": [
    { name: "Node.js", level: 85 },
    { name: "Express", level: 80 },
    { name: "Python", level: 75 },
    { name: "Django", level: 70 },
    { name: "GraphQL", level: 65 },
    { name: "Apollo", level: 60 }
  ],
  "Database": [
    { name: "MongoDB", level: 80 },
    { name: "PostgreSQL", level: 75 },
    { name: "Prisma", level: 70 },
    { name: "SQL", level: 85 }
  ],
  "DevOps & Tools": [
    { name: "Git", level: 90 },
    { name: "Docker", level: 65 },
    { name: "CI/CD", level: 60 },
    { name: "AWS", level: 55 }
  ],
  "Data Analysis": [
    { name: "Excel", level: 95 },
    { name: "Pandas", level: 80 },
    { name: "Tableau", level: 75 },
    { name: "Power BI", level: 70 },
    { name: "Scikit-learn", level: 65 }
  ]
} as const;