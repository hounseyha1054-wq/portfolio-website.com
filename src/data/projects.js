import smileHrImg from "../assets/smile-hr.jpg";
import studentGuidanceImg from "../assets/student-guidance.jpg";

export const projects = [
  {
    id: 7,
    title: "Emerald Bistro",
    category: "Web Development",
    description:
      "A full-featured cafe website with an online menu, ordering system, and modern responsive UI.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    tech: ["React.js", "Tailwind CSS", "Node.js"],
    link: "https://github.com/hounseyha1054-wq/EmerRaldWebsit.com",
    liveDemo: "https://emer-rald-websit-com-kfhz.vercel.app/",
    featured: true,
  },
  {
    id: 11,
    title: "Personal Expense Tracker",
    category: "Mobile App",
    description:
      "A Flutter mobile app that helps users track daily income and expenses, visualize spending habits with charts, and manage budgets — backed by Firebase for auth and MongoDB for data storage.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    tech: ["Flutter", "Dart", "Firebase", "MongoDB"],
    link: "https://github.com/hounseyha1054-wq",
    liveDemo: "https://personal-expense-tracker-three-zeta.vercel.app/",
    featured: true,
  },
  {
    id: 10,
    title: "Smile HR",
    category: "Web App",
    description:
      "A full-stack HR management system built with TypeScript, Node.js, and PostgreSQL for managing employees, attendance, leave requests, and payroll.",
    image: smileHrImg,
    tech: ["TypeScript", "Node.js", "PostgreSQL"],
    link: "https://github.com/hounseyha1054-wq",
    liveDemo: "https://hr-msys-kh.vercel.app/login",
    featured: true,
  },
  {
    id: 12,
    title: "Student Guidance System",
    category: "Web App",
    description:
      "A career guidance expert system for students: a 69-question assessment across 10 career fields recommends matching careers with salary, skills, and education. Includes student, teacher, and admin dashboards, Google sign-in, and English/Khmer language support.",
    image: studentGuidanceImg,
    tech: ["Python", "Flask", "PostgreSQL", "JavaScript", "Bootstrap", "Firebase Auth"],
    link: "https://github.com/hounseyha1054-wq/Guidance-Student.com.kh",
    liveDemo: "https://guidance-studentcomkh-frontend.vercel.app/",
    featured: false,
  },
];

export const projectCategories = [
  "All",
  "Web Development",
  "Mobile App",
  "Web App",
];
