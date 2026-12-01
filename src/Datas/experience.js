import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Heart,
  UsersRound,
} from "lucide-react";
import { mobileAppCount, webAppCount } from "./projectStats.js";

export const experienceContent = {
  eyebrow: "My experience",
  heading: "Professional",
  headingHighlight: "Experience",
  description:
    "My journey in web and mobile development—building real-world projects and creating digital solutions that make an impact.",
  years: "2.10",
  role: "Full Stack Developer",
  quote:
    "Every project is a new opportunity to learn, improve and create something better.",
};

export const experiences = [
  {
    period: "2024 — Present",
    date: "Jan 2024 – Present",
    title: "Front-End Developer / Full Stack Developer",
    company: "Q-Techx Solutions",
    location: "Tiruppattur, Tamil Nadu",
    description:
      "Develop responsive web and mobile applications with React.js, React Native, JavaScript, Tailwind CSS and Firebase. Build reusable component-based architectures with real-time database integrations, ensure cross-platform compatibility and performance, and create clean, user-friendly interfaces. Collaborate with the team using Agile practices and Git/GitHub.",
    technologies: ["HTML5", "CSS3", "JavaScript","React.js", "React Native", "Tailwind CSS", "Firebase","MySQL","Node.js", "Express.js", "Git", "GitHub"],
    icon: BriefcaseBusiness,
    accent: "orange",
    mark: "Q",
  },
  {
    period: "2023 — 2023",
    date: "Sep 2023 – Nov 2023",
    title: "Frontend Web Developer",
    company: "Senchola University",
    description:
      "Contributed to an e-commerce website using React, completing tasks on schedule while strengthening frontend development skills. Also explored building a daily test-results reporting interface with HTML, CSS, JavaScript and React.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"],
    icon: Code2,
    accent: "violet",
    mark: "S",
  },
  {
    period: "2021 — 2023",
    date: "2021 – 2023",
    title: "Master of Computer Applications (MCA)",
    company: "K.S.R College of Engineering (Autonomous)",
    location: "Tiruchengode, Tamil Nadu",
    description: "GPA: 8.19",
    technologies: [],
    icon: GraduationCap,
    accent: "blue",
    mark: "MCA",
  },
  {
    period: "2018 — 2021",
    date: "2018 – 2021",
    title: "Bachelor of Science in Mathematics (B.Sc Mathematics)",
    company: "Mazharul Uloom College",
    location: "Ambur, Tamil Nadu",
    description: "GPA: 7.4",
    technologies: [],
    icon: GraduationCap,
    accent: "violet",
    mark: "B.Sc",
  },
];

export const technologyAccents = {
  "React.js": "cyan",
  "React Native": "cyan",
  "Node.js": "green",
  "Express.js": "slate",
  MySQL: "orange",
  "Tailwind CSS": "cyan",
  HTML5: "orange",
  CSS3: "cyan",
  JavaScript: "yellow",
  Bootstrap: "violet",
  "REST APIs": "violet",
  AsyncStorage: "slate",
  Firebase: "orange",
  Git: "pink",
  GitHub: "slate",
};

export const experienceHighlights = [
  { value: `${webAppCount} / ${mobileAppCount}`, label: "Web / Mobile Apps", icon: Code2, accent: "violet" },
  { value: "15+", label: "Happy clients", icon: UsersRound, accent: "blue" },
  { value: "100%", label: "Client satisfaction", icon: Heart, accent: "pink" },
  { value: "Continuous", label: "Learning & growth", icon: GraduationCap, accent: "green" },
];
