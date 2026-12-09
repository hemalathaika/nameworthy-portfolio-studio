// Edit everything shown on the portfolio here.
import portfolioPreview from "@/assets/portfolio-website-preview.jpeg.asset.json";
import studentDashboardPreview from "@/assets/student-management-dashboard.webp.asset.json";
import expenseDashboardPreview from "@/assets/expense-tracker-dashboard.webp.asset.json";

export const profile = {
  name: "Your Name",
  firstName: "Your",
  lastName: "Name",
  initials: "YN",
  title: "Software Developer",
  location: "Your City, Country",
  email: "you@example.com", // replace with your real email
  linkedin: "", // e.g. https://linkedin.com/in/yourname
  github: "", // e.g. https://github.com/yourname
  available: true,
};

export const skills = [
  { group: "Frontend Development", code: "01", items: [["HTML5", "</>"], ["CSS3", "{ }"], ["JavaScript", "JS"], ["React.js", "⚛"]] },
  { group: "Programming", code: "02", items: [["Python", "py"], ["Java", "☕"]] },
  { group: "Database", code: "03", items: [["SQL", "⌸"], ["SQLite", "db"]] },
  { group: "Tools & Technologies", code: "04", items: [["Git", "⎇"], ["GitHub", "gh"], ["VS Code", "⌨"], ["Responsive Web Design", "▭"]] },
] as const;

export type Project = { title: string; category: string; description: string; tech: string[]; demo: string; source: string; image?: string };
// Leave demo/source empty until you have real URLs — the buttons will show "Link coming soon".
// Add `image: <url>` to show a real preview instead of the numbered placeholder.
export const projects: Project[] = [
  { title: "Personal Portfolio Website", category: "Web Design", description: "A modern and responsive portfolio website designed to showcase professional identity, technical skills, and creative work.", tech: ["React", "CSS3", "Responsive"], demo: "", source: "", image: portfolioPreview.url },
  { title: "Student Management System", category: "Software", description: "A software project designed to organize and manage student-related information efficiently.", tech: ["Java", "SQL"], demo: "", source: "", image: studentDashboardPreview.url },
  { title: "Expense Tracker", category: "Application", description: "A simple application concept for organizing expenses and tracking financial records.", tech: ["Python", "SQLite"], demo: "", source: "", image: expenseDashboardPreview.url },
];

export const journey = [
  { kind: "Education", period: "YYYY — YYYY", title: "Your Degree / Course", place: "Your Institution", text: "Add your field of study and key subjects." },
  { kind: "Technical learning", period: "YYYY", title: "Web Development Fundamentals", place: "Self-directed", text: "Describe the technologies you have been learning." },
  { kind: "Personal projects", period: "YYYY", title: "Building real projects", place: "Independent", text: "Summarise the projects you built and what you learned." },
  { kind: "Internships", period: "Add when available", title: "Internship title", place: "Company name", text: "Placeholder — add internship details when you have them." },
  { kind: "Certifications", period: "Add when available", title: "Certification name", place: "Issuing organisation", text: "Placeholder — list certifications you have earned." },
];

export const services = [
  { title: "Web Development", text: "Building modern and responsive websites." },
  { title: "Frontend Development", text: "Creating intuitive and interactive user interfaces." },
  { title: "Portfolio Development", text: "Developing professional personal portfolio websites." },
  { title: "Website Optimization", text: "Improving website responsiveness and usability." },
];
