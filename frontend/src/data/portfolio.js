import ClassConnectImage from "../assets/projects screenshots/ClassConnect.webp";
import RxCareImage from "../assets/projects screenshots/RxCare.webp";
import MahabodhiImage from "../assets/projects screenshots/Mahabodhi.webp";
import OlaImage from "../assets/projects screenshots/Ola.webp";
import C_Certificate from "../assets/certificates/C_Certificate.webp";
import ExcelCertificate from "../assets/certificates/Excel_Certificate.webp";
import JavascriptCertificate from "../assets/certificates/Javascript_Certificate.webp";
import PythonCertificate from "../assets/certificates/Python_Certificate.webp";
import SqlCertificate from "../assets/certificates/SQL_Certificate.webp";

export const personalInfo = {
  name: "Praveen",
  roles: ["Full Stack Developer", "Data Analyst", "Problem Solver"],
  bio: "Aspiring Full-Stack Developer and Data Analyst passionate about building modern web applications and transforming data into actionable insights.",
  longBio:
    "I'm a BCA student and aspiring Full-Stack Developer & Data Analyst passionate about building scalable web applications and transforming data into actionable insights. I work with the MERN stack, Python, SQL, Excel, and Power BI to create impactful digital solutions.",
  email: "praveen.bca2326@gmail.com",
  phone: "+91-7667442861",
  location: "Patna, India",
  resumeUrl: "/assets/Praveen_MERN_resume.pdf",
  social: {
    github: "https://github.com/kumar-praveen",
    linkedin: "https://linkedin.com/in/praveen76",
    email: "mailto:praveen.bca2326@gmail.com",
    instagram: "https://instagram.com/praveen.ydv45",
  },
  stats: [
    { label: "Years of Technical Journey", value: "3+" },
    { label: "Minor Projects Completed", value: "30+" },
    { label: "Major Projects Completed", value: "20+" },
    { label: "Technologies Explored", value: "25+" },
  ],
};

export const navLinks = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Projects", href: "projects" },
  { name: "Skills", href: "skills" },
  { name: "Certifications", href: "certifications" },
  { name: "Contact", href: "contact" },
];

export const projects = [
  {
    id: 1,
    title: "RxCare - An E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, secure payment processing, and an intuitive admin dashboard for drug store.",
    category: "fullstack",
    technologies: ["React", "Node.js", "MongoDB", "Razorpay", "Redux"],
    liveUrl: "#",
    githubUrl: "https://github.com/kumar-praveen/RxCare-Online-Drug-Store",
    preview: RxCareImage,
  },
  {
    id: 2,
    title: "ClassConnect - An LMS",
    description:
      "A full-stack LMS platform for managing courses, student, entrollments, and learning progress, includes authentication, role-based access control, course management, and payment integration.",
    category: "fullstack",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    liveUrl: "#",
    githubUrl: "https://github.com/kumar-praveen/ClassConnect",
    emoji: "📋",
    preview: ClassConnectImage,
  },
  {
    id: 3,
    title: "Ola Data Analysis Dashboard",
    description:
      "Analyzed Ola ride-booking data using SQL, Excel, and Power BI to uncover trends in bookings, cancellations, revenue, and customer behavior. Built interactive dashboards with KPIs and visual insights to support data-driven decision-making.",
    category: "data analysis",
    technologies: [
      "Power BI",
      "SQL",
      "Excel",
      "Data Visualization",
      "Data Cleaning",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/kumar-praveen/Ola-Data-Analysis-Project",
    emoji: "📊",
    preview: OlaImage,
  },
  {
    id: 4,
    title: "Mahabodhi College Clone",
    description:
      "A production grade frontend clone of aleardy existing website of Mahabodhi College. Build during an intership.",
    category: "Frontend",
    technologies: ["NextJS", "Express.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "https://github.com/kumar-praveen/Mahabodhi-College-Clone",
    preview: MahabodhiImage,
  },
];

export const projectCategories = [
  { key: "all", label: "All Projects" },
  { key: "Frontend", label: "Frontend" },
  { key: "fullstack", label: "Full Stack" },
  { key: "data analysis", label: "Data Analysis" },
];

export const skillCategories = [
  {
    title: "Web Technologies",
    skills: [
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "HTML5", icon: "SiHtml5" },
      { name: "CSS3", icon: "FaCss" },
      { name: "TailwindCSS", icon: "SiTailwindcss" },
      { name: "Redux", icon: "SiRedux" },
      { name: "Framer Motion", icon: "SiFramer" },
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Express", icon: "SiExpress" },
      { name: "REST APIs", icon: "TbApi" },
    ],
  },
  {
    title: "Data Analysis",
    icon: "📊",
    skills: [
      { name: "Python", icon: "SiPython" },
      { name: "NumPy", icon: "SiNumpy" },
      { name: "Pandas", icon: "SiPandas" },
      { name: "Matplotlib", icon: "FaChartPie" },
      { name: "SQL", icon: "SiMysql" },
      { name: "Microsoft Excel", icon: "FaRegFileExcel" },
      { name: "Power BI", icon: "BsBarChartFill" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL", icon: "SiMysql" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "VSCode", icon: "SiVsco" },
      { name: "Postman", icon: "SiPostman" },
      { name: "Vercel", icon: "SiVercel" },
    ],
  },
];

export const certifications = [
  {
    id: 1,
    title: "SQL Certificate from HackerRank",
    issuer: "HackerRank",
    date: "June 2025",
    certificateUrl: SqlCertificate,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: 2,
    title: "Python Certificate for Spoken Tutorial-IIT Bombay",
    issuer: "IIT Bombay",
    date: "March 2024",
    certificateUrl: PythonCertificate,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: 3,
    title: "Javascript Certificate from Spoken Tutorial-IIT Bombay",
    issuer: "IIT Bombay",
    date: "September 2025",
    certificateUrl: JavascriptCertificate,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 4,
    title: "MS Excel Certificate from Simplilearn",
    issuer: "Simplilearn",
    date: "January 2026",
    certificateUrl: ExcelCertificate,
    gradient: "from-red-500 to-pink-500",
  },
  {
    id: 5,
    title: "C Programming Certificate from Spoken Tutorial-IIT Bombay",
    issuer: "IIT Bombay",
    date: "June 2025",
    certificateUrl: C_Certificate,
    gradient: "from-cyan-500 to-blue-500",
  },
];
