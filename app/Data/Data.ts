export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
];

export const projectCategories = [
  "All",
  "Websites",
  "CRMs",
  "Chatbots",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const projects = [
  {
    slug: "trendy-rental-website",
    category: "Websites",
    tag: "Rental Platform",
    title: "Trendy Rental – Stylish Home Rental Web App",
    desc: "A modern rental platform connecting property owners and tenants with a fast, secure, and user-friendly experience for browsing, booking, and managing property listings.",
    image: "/WhatsApp Image 2026-08-02 at 4.27.45 PM.jpeg",
    gallery: [
      "/WhatsApp Image 2026-08-02 at 4.27.45 PM.jpeg",
      "/WhatsApp Image 2026-08-02 at 4.27.45 PM (1).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.27.45 PM (2).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.27.45 PM (3).jpeg",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js"],
  },
  {
    slug: "servixa-technology-portfolio",
    category: "Websites",
    tag: "Portfolio Website",
    title: "Servixa Technology – IT Company Website",
    desc: "A modern and responsive portfolio website for Servixa Technology, designed to showcase its software solutions, technical expertise, and professional digital presence.",
    image: "/WhatsApp Image 2026-08-02 at 4.38.28 PM.jpeg",
    gallery: [
      "/WhatsApp Image 2026-08-02 at 4.38.28 PM.jpeg",
      "/WhatsApp Image 2026-08-02 at 4.38.28 PM (1).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.38.28 PM (2).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.38.28 PM (4).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.38.28 PM (3).jpeg",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    slug: "growthfuel-ecommerce-website",
    category: "Websites",
    tag: "E-commerce Website",
    title: "Basra fabrics – Modern E-commerce Website",
    desc: "A modern and responsive e-commerce website built to provide a smooth shopping experience with product browsing, intuitive navigation, and a fast, user-friendly interface.",
    image: "/WhatsApp Image 2026-08-02 at 4.48.07 PM.jpeg",
    gallery: [
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM.jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (1).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (2).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (3).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (4).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (5).jpeg",
      "/WhatsApp Image 2026-08-02 at 4.48.07 PM (6).jpeg",
    ],
    stack: ["React.js", "Node.js", "Tailwind CSS"],
  },
  {
    slug: "childcare-crm",
    category: "CRMs",
    tag: "Childcare CRM",
    title: "Childcare CRM – Lead & Booking Management System",
    desc: "A complete childcare CRM designed to help childcare centers manage leads, families, bookings, and follow-ups from one centralized dashboard. The system provides clear operational insights and makes it easier to track inquiries, convert leads into families, and manage upcoming bookings.",
    image: "/WhatsApp Image 2026-08-02 at 5.09.24 PM.jpeg",
    gallery: [
      "/WhatsApp Image 2026-08-02 at 5.09.24 PM.jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM.jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (1).jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (2).jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (4).jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (5).jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (6).jpeg",
      "/WhatsApp Image 2026-08-02 at 5.08.54 PM (7).jpeg",
    ],
    stack: ["Next.js", "Node.js", "MySQL"],
  },
  // {
  //   slug: "leadpilot-crm",
  //   category: "CRMs",
  //   tag: "Sales CRM",
  //   title: "LeadPilot CRM",
  //   desc: "A sales automation platform for lead capture, tracking, activities, and reporting with a sales pipeline view built for everyday team usage.",
  //   image:
  //     "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["Next.js", "Prisma", "Tailwind"],
  // },
  // {
  //   slug: "supportflow-desk",
  //   category: "CRMs",
  //   tag: "Support CRM",
  //   title: "SupportFlow Desk",
  //   desc: "A service management system for customer support teams, combining ticket flow, knowledge base access, and team productivity metrics.",
  //   image:
  //     "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["React", "Express", "MongoDB"],
  // },
  // {
  //   slug: "atlas-workflow-crm",
  //   category: "CRMs",
  //   tag: "Operations CRM",
  //   title: "Atlas Workflow CRM",
  //   desc: "A workflow-based CRM with custom modules, milestone tracking, and role-based visibility for teams managing multiple client accounts.",
  //   image:
  //     "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["Next.js", "Supabase", "Auth"],
  // },
  // {
  //   slug: "quickreply-ai-bot",
  //   category: "Chatbots",
  //   tag: "Customer Bot",
  //   title: "QuickReply AI Bot",
  //   desc: "A conversational bot for automated FAQs, appointment booking, and lead capture with a clean support flow across websites and WhatsApp.",
  //   image:
  //     "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["Node.js", "OpenAI", "Webhook"],
  // },
 {
  slug: "carebot-assistant",
  category: "Chatbots",
  tag: "Healthcare AI Chatbot",
  title: "CareBot – Healthcare Support Assistant",
  desc: "An AI-powered healthcare support chatbot designed to help patients get quick answers, understand available services, book appointments, and connect with staff when human assistance is needed.",
  image:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  stack: ["Next.js", "Node.js", "OpenAI API"],
},
  // {
  //   slug: "salesiq-concierge",
  //   category: "Chatbots",
  //   tag: "Sales Chatbot",
  //   title: "SalesIQ Concierge",
  //   desc: "A sales-focused bot that qualifies users, provides product recommendations, and engages prospects before they leave a landing page.",
  //   image:
  //     "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["React", "Chatbot API", "Analytics"],
  // },
  // {
  //   slug: "bookease-assistant",
  //   category: "Chatbots",
  //   tag: "Booking Bot",
  //   title: "BookEase Assistant",
  //   desc: "An appointment booking bot for local businesses, designed around calendar integration, reminders, and quick customer-friendly interactions.",
  //   image:
  //     "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
  //   stack: ["Next.js", "Calendar API", "Automation"],
  // },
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
      "Zubair understood the requirements quickly and turned our idea into a clean, working web application. Communication was easy throughout.",
    name: "Michael Carter",
    role: "Startup Founder, USA",
  },
  {
    quote:
      "We needed a developer who could handle both frontend and backend, and Zubair did a great job. The final product is fast and easy to use.",
    name: "James Wilson",
    role: "Business Owner, UK",
  },
  {
    quote:
      "Zubair was very responsive and handled our changes without making the project complicated. Really happy with how the website turned out.",
    name: "Daniel Brooks",
    role: "Product Manager, Canada",
  },
  {
    quote:
      "The dashboard Zubair built has made our day-to-day workflow much easier. He paid attention to the small details as well.",
    name: "Ryan Mitchell",
    role: "Operations Lead, Australia",
  },
  {
    quote:
      "Zubair did a solid job with the full-stack development. The frontend looks great and the backend integration works exactly as expected.",
    name: "Omar Hassan",
    role: "Founder, UAE",
  },
  {
    quote:
      "Working with Zubair was straightforward. He understood what we wanted, gave useful suggestions, and delivered the project on time.",
    name: "Ethan Parker",
    role: "Agency Owner, USA",
  },
  {
    quote:
      "We started with a pretty basic concept and Zubair helped turn it into a proper web product. Very happy with the overall result.",
    name: "Oliver Bennett",
    role: "Startup Founder, UK",
  },
  {
    quote:
      "Zubair was reliable throughout the project and always kept us updated. The website is clean, responsive, and performs really well.",
    name: "Noah Anderson",
    role: "Business Owner, Canada",
  },
  {
    quote:
      "I appreciated that Zubair took the time to understand our workflow before coding. It saved us a lot of unnecessary changes later.",
    name: "Liam Foster",
    role: "Product Lead, Australia",
  },
  {
    quote:
      "Good developer to work with. Zubair handled the frontend, APIs, and database side without needing constant supervision.",
    name: "Ahmed Al Mansoori",
    role: "Business Owner, UAE",
  },
  {
    quote:
      "The new website looks much more professional and is noticeably faster than our previous one. Zubair did a great job.",
    name: "Chris Morgan",
    role: "Founder, USA",
  },
  {
    quote:
      "Zubair communicated clearly and was open to feedback throughout the project. Everything was delivered in a very organized way.",
    name: "George Taylor",
    role: "Project Manager, UK",
  },
  {
    quote:
      "We needed a custom admin panel with a few integrations and Zubair handled the technical side really well. Would work with him again.",
    name: "Lucas Martin",
    role: "Business Owner, Canada",
  },
  {
    quote:
      "Zubair helped us improve both the design and functionality of our platform. The result feels much easier for our customers to use.",
    name: "Jack Wilson",
    role: "Product Manager, Australia",
  },
  {
    quote:
      "Very easy to communicate with and technically strong. Zubair understood our requirements without needing everything explained multiple times.",
    name: "Khalid Rahman",
    role: "Startup Founder, UAE",
  },
  {
    quote:
      "The project went smoothly from start to finish. Zubair handled the development work professionally and was quick to fix anything we noticed.",
    name: "Matthew Reed",
    role: "Business Owner, USA",
  },
  {
    quote:
      "Zubair delivered a clean and reliable solution for our business. I especially liked how he explained the technical decisions along the way.",
    name: "Harry Collins",
    role: "Founder, UK",
  },
  {
    quote:
      "We had a tight deadline and Zubair managed to get everything ready without cutting corners. The final website looks great.",
    name: "Adam Scott",
    role: "Startup Founder, Canada",
  },
  {
    quote:
      "Zubair handled the complete web development side of our project and made the process surprisingly simple for us.",
    name: "Ben Harris",
    role: "Business Owner, Australia",
  },
  {
    quote:
      "Professional, responsive, and easy to work with. Zubair delivered exactly what we needed and made a few useful improvements along the way.",
    name: "Yousef Al Ali",
    role: "Founder, UAE",
  },
];
