export const personalInfo = {
  name: "Prabhat Singh",
  roles: [
    "Frontend Developer",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
  ],
  introduction:
    "Full Stack Developer passionate about building scalable, responsive, and high-performance web applications using React.js, Next.js, Node.js, and modern web technologies.",
  email: "prabhatsingh258025@gmail.com",
  phone: "8840421375",
  location: "Noida, India",
  linkedin: "https://linkedin.com/in/prabhat-singh",
  github: "https://github.com/prabhat-singh",
  resume: "/resume.pdf",
};

export const stats = [
  { value: "10+", label: "Projects Completed", icon: "FolderOpen" },
  { value: "6+", label: "Months Full Stack Exp.", icon: "Server" },
  { value: "1+", label: "Year Frontend Exp.", icon: "Monitor" },
  { value: "100%", label: "Responsive Designs", icon: "Smartphone" },
];

export const skills = {
  frontend: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "JavaScript (ES6+)", level: 88 },
    { name: "TypeScript", level: 75 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Redux", level: 78 },
    { name: "Context API", level: 85 },
    { name: "Framer Motion", level: 72 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 78 },
    { name: "RESTful APIs", level: 85 },
    { name: "PostgreSQL", level: 72 },
    { name: "MongoDB", level: 75 },
    { name: "Database Management", level: 70 },
  ],
  tools: [
    { name: "Git", level: 88 },
    { name: "GitHub", level: 88 },
    { name: "Axios", level: 85 },
    { name: "Vite", level: 80 },
    { name: "Postman", level: 82 },
		{ name: "Bitbucket", level: 82 }
  ],
};

export const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Novostack",
    duration: "Last 6 Months – Present",
    location: "Noida, India",
    type: "Full Stack",
    responsibilities: [
      "Working as a Full Stack Developer on a live client project: Direct Credit CRM",
      "Developed frontend modules using React.js and Next.js",
      "Built backend APIs using Node.js and Express.js",
      "Worked with PostgreSQL database for data management",
      "Integrated RESTful APIs for authentication, dashboard analytics, and user management",
      "Improved application performance and optimized API handling",
      "Collaborated with backend and frontend teams for scalable architecture",
      "Participated in debugging, deployment, and code reviews",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "Axios",
      "Git",
    ],
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Novostack",
    duration: "April 2025 – Present",
    location: "Noida, India",
    type: "Frontend",
    responsibilities: [
      "Developed reusable and responsive UI components",
      "Integrated APIs into frontend modules",
      "Improved SSR performance using Next.js",
      "Worked closely with backend developers",
      "Enhanced UI responsiveness and accessibility",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Axios",
      "REST APIs",
    ],
  },
  {
    id: 3,
    role: "US IT & Healthcare Recruiter",
    company: "Exprek Private Limited",
    duration: "July 2024 – March 2025",
    location: "Lucknow, India",
    type: "Recruiter",
    responsibilities: [
      "Sourced and recruited IT and Healthcare professionals for US-based clients",
      "Managed end-to-end recruitment lifecycle from sourcing to placement",
      "Collaborated with account managers to understand client requirements",
      "Maintained and updated candidate databases and tracking systems",
    ],
    techStack: ["Recruitment", "Talent Acquisition", "CRM", "Communication"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Direct Credit CRM",
    description:
      "Enterprise-level CRM platform developed for managing users, dashboards, and workflows. Worked on frontend modules and backend APIs, implemented authentication and dashboard analytics, and optimized API integration and performance.",
    bullets: [
      "Enterprise-level CRM platform for user and workflow management",
      "Implemented authentication and dashboard analytics modules",
      "Built scalable REST API integrations",
      "Optimized frontend performance with Next.js SSR",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
    ],
    // liveUrl: "#",
    // githubUrl: "#",
    featured: true,
    color: "cyan",
  },
  {
    id: 2,
    title: "Swiggy Clone Website",
    description:
      "Swiggy-inspired responsive frontend application with restaurant listing, menu management, search and filter functionality, and Context API for global state management.",
    bullets: [
      "Restaurant listing and menu management system",
      "Search and filter functionality for seamless UX",
      "Context API for global cart state management",
      "Fully responsive mobile-first design",
    ],
    techStack: ["React.js", "Axios", "Context API", "CSS3"],
    liveUrl: "https://swiggy-clone-website-sigma.vercel.app/",
    githubUrl: "#",
    featured: false,
    color: "violet",
  },
  {
    id: 3,
    title: "E-commerce Website",
    description:
      "Responsive e-commerce web application with Add to Cart functionality, product listing and cart management, and global state handling using Context API.",
    bullets: [
      "Full-featured product listing and cart management",
      "Add to Cart with persistent state via Context API",
      "Responsive layout optimized for all screen sizes",
      "Clean component architecture for scalability",
    ],
    techStack: ["React.js", "Axios", "Context API"],
    liveUrl: "https://e-commerce-website-roan-eight.vercel.app/",
    githubUrl: "#",
    featured: false,
    color: "cyan",
  },
  {
    id: 4,
    title: "Online Movie Ticket Booking",
    description:
      "Movie booking platform with showtime management, MERN stack application, user booking workflow, and ticket management system.",
    bullets: [
      "Showtime management and seat selection system",
      "User booking workflow with ticket confirmation",
      "MERN stack with Redux for complex state management",
      "MongoDB-backed data persistence",
    ],
    techStack: ["React.js", "Redux", "Express.js", "MongoDB"],
    // liveUrl: "#",
    // githubUrl: "#",
    featured: false,
    color: "violet",
  },
  // {
  //   id: 5,
  //   title: "Personal Portfolio Website",
  //   description:
  //     "Modern animated portfolio website with responsive and interactive UI, smooth animations, and reusable component architecture.",
  //   bullets: [
  //     "Modern animated design with smooth transitions",
  //     "Fully responsive across all device sizes",
  //     "Reusable component-based architecture",
  //     "Performance-optimized with clean code structure",
  //   ],
  //   techStack: ["React.js", "JavaScript", "CSS3"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   color: "cyan",
  // },
];

export const education = [
  {
    id: 1,
    degree: "B.Tech — Computer Science & Engineering",
    institution: "KCC ITM Greater Noida",
    university: "AKTU University",
    duration: "2020 – 2024",
    icon: "GraduationCap",
    grade: "Bachelor's Degree",
  },
  {
    id: 2,
    degree: "Intermediate (12th)",
    institution: "LBS Inter College",
    university: "",
    duration: "2018 – 2020",
    icon: "BookOpen",
    grade: "Intermediate",
  },
  {
    id: 3,
    degree: "High School (10th)",
    institution: "Aatreya Academy",
    university: "",
    duration: "2016 – 2018",
    icon: "School",
    grade: "High School",
  },
];

export const strengths = [
  "Responsive UI Development",
  "REST API Integration",
  "Full Stack Development",
  "Database Management",
  "State Management",
  "Performance Optimization",
  "Clean Code Architecture",
  "Component Reusability",
];

export const filterTags = [
  "All",
  "React.js",
  "Next.js",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "Redux",
];
