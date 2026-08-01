export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
];

export const projects = [
  {
    slug: "node-inventory-api",
    tag: "Web Application",
    title: "Node JS Project",
    desc: "A real-time inventory and order API built on Node.js and Express, handling authentication, websockets, and a queue-based checkout flow.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    stack: ["Node.js", "Express", "MongoDB", "Socket.io"],
  },
  {
    slug: "admin-dashboard",
    tag: "Web Application",
    title: "Admin Dashboard",
    desc: "A data-dense analytics dashboard with live charts, role-based access, and a dark-mode-first component system.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    stack: ["React", "Recharts", "Tailwind", "PostgreSQL"],
  },
  {
    slug: "react-forecast-app",
    tag: "Web Application",
    title: "React JS Application",
    desc: "A predictive analytics front-end for a fintech client, visualizing trend forecasts with smooth chart transitions.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    stack: ["React", "Framer Motion", "D3.js"],
  },
  {
    slug: "mobile-fitness-app",
    tag: "Mobile Application",
    title: "Fit Track Mobile",
    desc: "Cross-platform fitness tracker with offline-first sync and animated progress rings.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    stack: ["React Native", "Expo", "Firebase"],
  },
];

export const services = [
  {
    title: "Front-End Development",
    desc: "Pixel-accurate, responsive interfaces built with React and Next.js, animated with intent rather than decoration.",
  },
  {
    title: "Back-End Development",
    desc: "APIs and services in Node.js with clean data models, auth, and background jobs that scale past the demo.",
  },
  {
    title: "Full-Stack Web Apps",
    desc: "End-to-end products — from schema to shipped UI — for startups that need one person who can own the whole stack.",
  },
 
];

export const testimonials = [
  {
    quote:
      "Lara took a rough brief and turned it into a product our users actually enjoy using. Communication was clear at every step.",
    name: "Robert Anton",
    role: "Business Owner",
  },
  {
    quote:
      "The dashboard she built cut our reporting time from hours to minutes. Genuinely one of the best hires we've made.",
    name: "Priya Nair",
    role: "Product Lead, Finomo",
  },
  {
    quote:
      "Fast, precise, and unusually good at explaining trade-offs before they became problems.",
    name: "Daniel Cruz",
    role: "Founder, Northline",
  },
];