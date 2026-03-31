import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export const profileData = {
  name: "Vidhu Preman",
  title: "Full Stack Developer & Student",
  description:
    "I'm a passionate software engineering student building accessible, interactive, and beautiful web applications. With a focus on React and Node.js, I love creating experiences that impact people positively.",
  email: "jane.doe@example.com",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
};

export const skills = [
  { name: "React", level: 90, icon: FaReact, color: "text-blue-500" },
  { name: "Node.js", level: 75, icon: FaNodeJs, color: "text-green-500" },
  { name: "Python", level: 80, icon: FaPython, color: "text-yellow-500" },
  { name: "Database/SQL", level: 70, icon: FaDatabase, color: "text-slate-500" },
  { name: "HTML & CSS", level: 95, icon: FaCss3Alt, color: "text-blue-600" },
];

export const projects = [
  {
    title: "ClubSync",
    description: "A complete club management app featuring real-time chat, event scheduling, and role-based access.",
    tech: ["React", "Firebase", "Tailwind"],
    github: "#",
    live: "#",
    category: "React",
  },
  {
    title: "Library System",
    description: "Book tracking and reservation system built for a local community library.",
    tech: ["Python", "Flask", "MySQL"],
    github: "#",
    live: "#",
    category: "Python",
  },
  {
    title: "Portfolio V1",
    description: "My first portfolio built primarily with raw HTML, CSS and minimal JS.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "#",
    live: "#",
    category: "Other",
  },
  {
    title: "EcoTracker",
    description: "An app to track daily carbon footprint and suggest eco-friendly alternatives.",
    tech: ["React Native", "Node.js"],
    github: "#",
    live: "#",
    category: "React",
  },
];

export const education = [
  {
    degree: "B.S. in Computer Science",
    school: "State University",
    year: "2023 - Present",
    details: "Focus on Software Engineering and Systems Design. GPA: 3.8",
  },
  {
    degree: "High School Diploma",
    school: "Tech High",
    year: "2019 - 2023",
    details: "Valedictorian, President of the Coding Club.",
  },
];
