import {
  FaBrain,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaLaptopCode,
  FaLinkedin,
  FaNetworkWired,
  FaPython,
  FaReact,
  FaServer,
  FaTools
} from "react-icons/fa";
import {
  SiDjango,
  SiDocker,
  SiFlask,
  SiJavascript,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiScikitlearn,
  SiSocketdotio,
  SiSpringboot,
  SiTailwindcss,
  SiTensorflow
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const personal = {
  name: "Bhavesh Sonawane",
  role: "Java Full Stack Developer",
  headline: "Building scalable Java backends & intelligent web applications.",
  college: "Trinity Academy of Engineering, Pune",
  location: "Pune, Maharashtra, India",
  email: "bhaveshsonawane135@gmail.com",
  phone: "+91 9359899689",
  github: "https://github.com/BSonawan",
  linkedin: "https://www.linkedin.com/in/bhavesh-sonawane-b84100341/",
  resume: "/Bhavesh_Sonawane_MCA.pdf",
  availability: "Open to SDE · Java Full Stack · Backend & AI/ML Roles",
  typingRoles: [
    "Java Full Stack Developer",
    "Spring Boot & REST API Engineer",
    "Applied AI / ML Builder",
    "MCA Candidate · 8.88 CGPA"
  ]
};

export const highlights = [
  { value: "8.88", suffix: "/10", label: "MCA CGPA", detail: "Trinity Academy, Pune" },
  { value: "2", suffix: "", label: "Internships", detail: "GTT Data & Vital Skills" },
  { value: "5", suffix: "+", label: "Shipped Projects", detail: "Spring Boot, React & NLP" },
  { value: "SIH '26", suffix: "", label: "Hackathon & Aavishkar", detail: "National & Zonal Tech" }
];

export const socials = [
  { label: "GitHub", href: personal.github, icon: FaGithub },
  { label: "LinkedIn", href: personal.linkedin, icon: FaLinkedin }
];

export const skills = [
  {
    group: "Backend & APIs",
    icon: FaServer,
    items: [
      { name: "Spring Boot", icon: SiSpringboot, href: "https://spring.io/projects/spring-boot" },
      { name: "RESTful APIs", icon: FaNetworkWired, href: "https://restfulapi.net/" },
      { name: "JWT & RBAC", icon: FaServer, href: "https://jwt.io/" },
      { name: "Django & Flask", icon: SiDjango, href: "https://www.djangoproject.com/" }
    ]
  },
  {
    group: "Languages & Core CS",
    icon: FaCode,
    items: [
      { name: "Java 21", icon: FaJava, href: "https://www.java.com/" },
      { name: "Python", icon: FaPython, href: "https://www.python.org/" },
      { name: "JavaScript", icon: SiJavascript, href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "DSA & OOP", icon: FaLaptopCode, href: "https://docs.oracle.com/javase/tutorial/java/concepts/" }
    ]
  },
  {
    group: "Frontend & Web",
    icon: FaReact,
    items: [
      { name: "React.js", icon: FaReact, href: "https://react.dev/" },
      { name: "HTML5", icon: FaHtml5, href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS3", icon: FaCss3Alt, href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "Tailwind CSS", icon: SiTailwindcss, href: "https://tailwindcss.com/" }
    ]
  },
  {
    group: "Databases",
    icon: FaDatabase,
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, href: "https://www.postgresql.org/" },
      { name: "MySQL", icon: SiMysql, href: "https://www.mysql.com/" },
      { name: "Hibernate / JPA", icon: SiSpringboot, href: "https://hibernate.org/" },
      { name: "SQL & DBMS", icon: FaDatabase, href: "https://www.postgresql.org/docs/" }
    ]
  },
  {
    group: "AI & Machine Learning",
    icon: FaBrain,
    items: [
      { name: "TensorFlow & Keras", icon: SiTensorflow, href: "https://www.tensorflow.org/" },
      { name: "BERT / NLP", icon: FaBrain, href: "https://huggingface.co/" },
      { name: "Scikit-Learn", icon: SiScikitlearn, href: "https://scikit-learn.org/" },
      { name: "Pandas & NumPy", icon: SiPandas, href: "https://pandas.pydata.org/" }
    ]
  },
  {
    group: "Tools & DevOps",
    icon: FaTools,
    items: [
      { name: "Git & GitHub", icon: FaGitAlt, href: "https://git-scm.com/" },
      { name: "Docker", icon: SiDocker, href: "https://www.docker.com/" },
      { name: "Postman", icon: SiPostman, href: "https://www.postman.com/" },
      { name: "VS Code", icon: VscVscode, href: "https://code.visualstudio.com/" }
    ]
  }
];

export const experiences = [
  {
    role: "Machine Learning Intern",
    company: "GTT Data Solutions Ltd.",
    dates: "Feb 2026 – Apr 2026",
    location: "Pune, Maharashtra",
    badge: "On-site / Industry Internship",
    summary:
      "Applied machine learning workflows to real-world datasets, collaborating with teammates to turn raw data into evaluated predictive models.",
    highlights: [
      "Preprocessed real-world datasets and iterated on supervised ML models and evaluation metrics.",
      "Participated in project-based model development exercises and structured technical reviews.",
      "Collaborated with team members to analyze problem statements and propose data-driven engineering solutions."
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Machine Learning"]
  },
  {
    role: "Java Programming Virtual Intern",
    company: "Vital Skills · Techkriti, IIT Kanpur",
    dates: "Jul 2024 – Aug 2024",
    location: "Remote",
    badge: "Virtual Internship",
    summary:
      "Completed an intensive Java programming internship conducted in association with Techkriti, IIT Kanpur, strengthening core OOP and problem-solving.",
    highlights: [
      "Built modular Java console and logic exercises emphasizing OOP principles and exception handling.",
      "Practiced clean application structuring, collections, and systematic debugging workflows."
    ],
    tech: ["Java", "OOP", "Collections", "Debugging", "DSA Fundamentals"]
  }
];

export const educationTimeline = [
  {
    year: "Expected 2027",
    title: "Master of Computer Applications (MCA)",
    place: "Trinity Academy of Engineering, Pune",
    score: "CGPA: 8.88 / 10.00",
    current: true,
    description:
      "Focused on Java full-stack engineering, Spring Boot microservices, database internals, and applied machine learning systems."
  },
  {
    year: "2025",
    title: "BBA (Computer Applications)",
    place: "Panchvati College of Management, Nashik",
    score: "CGPA: 7.14 / 10.00",
    current: false,
    description:
      "Built strong fundamentals in software development, relational databases, web programming, and computer science concepts."
  },
  {
    year: "2022",
    title: "Higher Secondary Certificate (HSC)",
    place: "LVH College of Arts, Commerce and Science, Nashik",
    score: "Percentage: 60.40%",
    current: false,
    description: "Completed higher secondary education with analytical and quantitative foundations."
  },
  {
    year: "2020",
    title: "Secondary School Certificate (SSC)",
    place: "Madhyamik Vidyalaya, Untwadi CIDCO, Nashik",
    score: "Percentage: 82.60%",
    current: false,
    description: "Achieved distinction-level academic performance with strong interest in mathematics and computing."
  }
];

export const projects = [
  {
    title: "ProblemCircle",
    category: "Full Stack & NLP",
    filterKey: "fullstack",
    badge: "Featured Architecture",
    description:
      "A Q&A community platform built with Java 21, Spring Boot 3, React, PostgreSQL, and Python NLP services.",
    details:
      "ProblemCircle integrates five core community workflows—question posting, answers, voting, discussion saving, and bounty management—secured with JWT authentication and backed by BERT and Sentence-BERT NLP services.",
    role: "Full-stack architecture, Spring Boot REST APIs, JWT security, PostgreSQL schema, and Python NLP microservice integration",
    impact: "Combines reliable Java backend engineering with automated toxic-comment filtering and duplicate-question detection.",
    features: [
      "5 core features: Q&A, voting, saves & bounty management",
      "JWT authentication & role-based authorization",
      "BERT & Sentence-BERT Python REST microservices"
    ],
    tech: ["Java 21", "Spring Boot 3", "React.js", "PostgreSQL", "Python", "BERT", "JWT"],
    icons: [SiSpringboot, FaReact],
    color: "",
    github: "https://github.com/BSonawan/problem-circle",
    live: "#"
  },
  {
    title: "FlowerSense AI · Iris Classifier",
    category: "Computer Vision & AI",
    filterKey: "ai",
    badge: "105 Species · CNN",
    description:
      "A flower recognition system using TensorFlow, Keras, MobileNetV2, and Flask APIs for image and webcam predictions.",
    details:
      "Trained convolutional and MobileNetV2 models across 16,500+ images covering 105 flower species (plus dedicated Iris classification across Setosa, Versicolor, and Virginica), served via Flask APIs with image upload, webcam prediction, and analytics.",
    role: "Dataset preprocessing, CNN / MobileNetV2 training pipeline, Flask REST APIs, and analytics dashboard",
    impact: "Delivers fast species predictions across upload, webcam, and batch classification workflows.",
    features: [
      "105 flower species across 16,500+ training images",
      "MobileNetV2 transfer learning & CNN classification",
      "Flask REST APIs with upload, webcam & batch prediction"
    ],
    tech: ["Python", "Flask", "TensorFlow", "Keras", "MobileNetV2", "NumPy"],
    icons: [SiTensorflow, SiFlask],
    color: "",
    github: "https://github.com/BSonawan/IRIS-FLOWER-CLASSIFICATION",
    live: "#"
  },
  {
    title: "Intranet Chat & Whiteboard",
    category: "Realtime Collaboration",
    filterKey: "fullstack",
    badge: "WebSocket & Sockets",
    description:
      "A local-network chat and whiteboard application for messaging, file sharing, and synchronized collaboration.",
    details:
      "Engineered for classrooms and organizations using Java client-server architecture, socket/WebSocket communication, Swing/AWT & web interfaces, authenticated access, and MySQL persistence.",
    role: "Socket/WebSocket messaging engine, collaborative whiteboard sync, authentication, and MySQL schema",
    impact: "Enables zero-internet local team collaboration with simultaneous chat and visual whiteboarding.",
    features: [
      "Real-time one-to-one & group intranet messaging",
      "Shared interactive collaborative whiteboard",
      "File sharing & authenticated access control"
    ],
    tech: ["Java", "Spring Boot", "WebSocket", "Socket Programming", "MySQL", "Swing/AWT"],
    icons: [SiSpringboot, SiSocketdotio],
    color: "",
    github: "https://github.com/BSonawan/Intranet-Chat-Application",
    live: "#"
  },
  {
    title: "Campus Connect",
    category: "Campus Platform",
    filterKey: "fullstack",
    badge: "RBAC & Workflows",
    description:
      "A role-based campus platform for posts, events, announcements, and administrator approval workflows.",
    details:
      "Built with backend REST APIs, PostgreSQL data modeling, JWT authentication, and student/faculty interaction features to unify campus communication in one responsive hub.",
    role: "Backend APIs, PostgreSQL integration, JWT & RBAC security, and responsive frontend screens",
    impact: "Streamlines campus announcements, event coordination, and academic resource sharing.",
    features: [
      "Posts, comments, likes & event announcements",
      "JWT auth, RBAC & administrator approval workflows",
      "PostgreSQL-backed student & faculty portal"
    ],
    tech: ["Django", "PostgreSQL", "JWT", "HTML5", "CSS3", "JavaScript"],
    icons: [SiDjango, SiPostgresql],
    color: "",
    github: personal.github,
    live: "#"
  },
  {
    title: "Tourism Management System",
    category: "Web Application",
    filterKey: "fullstack",
    badge: "End-to-End CRUD",
    description:
      "A web application for tourism destination listings, booking workflows, and relational database records.",
    details:
      "Designed to bring travel itineraries, customer workflows, and structured backend management together with clean database CRUD operations.",
    role: "Application workflow design, relational database CRUD implementation, and UI screens",
    impact: "Consolidates tourism operations and customer-facing data into a single structured interface.",
    features: [
      "Centralized destination & itinerary workflows",
      "Relational database CRUD management",
      "Clean, structured user interface"
    ],
    tech: ["Java", "SQL", "HTML5", "CSS3", "JavaScript"],
    icons: [FaJava, SiMysql],
    color: "",
    github: "https://github.com/BSonawan/Tourism-Management-system",
    live: "#"
  }
];

export const certifications = [
  {
    title: "Machine Learning Internship Certification",
    issuer: "GTT Data Solutions Ltd.",
    detail: "Practical ML model development, dataset analysis, and project delivery."
  },
  {
    title: "Java Programming Virtual Internship",
    issuer: "Vital Skills · Techkriti, IIT Kanpur",
    detail: "Core Java OOP, collections, application logic, and debugging fundamentals."
  },
  {
    title: "Java Development Basics",
    issuer: "Applied Software Track",
    detail: "Object-oriented design, exception handling, and relational database integration."
  },
  {
    title: "German Language Certification (A1)",
    issuer: "College-Level Beginner Track",
    detail: "Foundational German reading, writing, and conversational communication."
  }
];

export const achievements = [
  {
    title: "Smart India Hackathon (SIH) 2026",
    tag: "National Hackathon · Team 107",
    description:
      "Competed as part of Team 107, architecting and pitching practical software solutions under rapid hackathon delivery constraints."
  },
  {
    title: "Aavishkar 2026–2027 Zonal Research",
    tag: "Engineering & Technology",
    description:
      "Presented an applied engineering project at the zonal-level Aavishkar Inter-University Research Project Competition."
  },
  {
    title: "College Chess Competition Winner",
    tag: "Strategy & Focus",
    description:
      "Won the college-level chess championship during BBA(CA), demonstrating composure, pattern analysis, and decision-making under pressure."
  },
  {
    title: "Inter-Campus Tug of War & NSS Volunteer",
    tag: "Teamwork & Leadership",
    description:
      "Member of the winning inter-campus Tug of War team and active National Service Scheme (NSS) community volunteer."
  }
];

export const navItems = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "achievements",
  "contact"
];
