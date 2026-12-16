// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your portfolio. No other file needs changes.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Dhruvrajsingh Rathore',
  short: 'Dhruvrajsingh',
  title: 'TE Computer Engineering Student',
  cgpa: '9.00',
  college: 'St Francis Institute of Technology',
  location: 'Mumbai, Maharashtra',
  roles: ['Frontend Developer', 'UI/UX Designer', 'Graphic Designer', 'Backend Developer'],
  intro:
    'I design and build for the web — from the first Figma frame to a working React app with a backend behind it. I also lead student tech communities at my college as CSI Chairperson and GDG Organizer.',
  email: 'soulgxzz@gmail.com',
  resume: '/resume.pdf', // file lives in /public/resume.pdf
  // Set to false once LinkedIn / Instagram below are your real ones
  showSampleNote: false,
}

// Contact form → your Google Form.
// Fill the three entry IDs from your Google Form's pre-filled link
// (⋮ → Get pre-filled link → fill test values → Get link → copy).
// The link looks like ...viewform?entry.123456789=test&entry.987654321=...
export const googleForm = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLScSG0lny9Z4AvdbVs_I5eTUwhgMgEPhh1tjf0M1WWRSR7ISpQ/formResponse',
  name: 'entry.789908604',
  email: 'entry.823238977',
  message: 'entry.79303077',
}

export const socials = [
  { name: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/Tech-DSRathore' },
  { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/dhruvrajsingh-rathore-bb0410336/' },
  { name: 'Instagram', icon: 'fa-brands fa-instagram', url: 'https://www.instagram.com/dhruvrajsingh.09/' },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
      { name: 'Python', icon: 'fa-brands fa-python', color: '#5a9fd4' },
      { name: 'HTML', icon: 'fa-brands fa-html5', color: '#e44d26' },
      { name: 'CSS', icon: 'fa-brands fa-css3-alt', color: '#2965f1' },
      { name: 'Java', icon: 'fa-brands fa-java', color: '#f89820' },
      { name: 'C', icon: 'fa-solid fa-c', color: '#7da7e0' },
      { name: 'SQL', icon: 'fa-solid fa-database', color: '#e8a33d' },
    ],
  },
  {
    title: 'Frameworks & tools',
    items: [
      { name: 'React JS', icon: 'fa-brands fa-react', color: '#61dafb' },
      { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#68a063' },
      { name: 'Express', icon: 'fa-solid fa-route', color: '#f2f0eb' },
      { name: 'Next.js', icon: 'fa-solid fa-n', color: '#f2f0eb' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#8c5cf6' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: '#38bdf8' },
      { name: 'GitHub', icon: 'fa-brands fa-github', color: '#f2f0eb' },
      { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05033' },
      { name: 'Linux', icon: 'fa-brands fa-linux', color: '#f2f0eb' },
    ],
  },
  {
    title: 'Design tools',
    items: [
      { name: 'Figma', icon: 'fa-brands fa-figma', color: '#a259ff' },
      { name: 'Canva', icon: 'fa-solid fa-palette', color: '#00c4cc' },
      { name: 'AutoCAD', icon: 'fa-solid fa-compass-drafting', color: '#e51050' },
    ],
  },
  {
    title: 'AI tools',
    items: [
      { name: 'Claude', icon: 'fa-solid fa-asterisk', color: '#d97757' },
      { name: 'ChatGPT', icon: 'fa-solid fa-comment-dots', color: '#10a37f' },
      { name: 'Gemini', icon: 'fa-solid fa-star', color: '#4e8cff' },
      { name: 'NotebookLM', icon: 'fa-solid fa-book-open', color: '#f2f0eb' },
      { name: 'Sora', icon: 'fa-solid fa-clapperboard', color: '#ff6b57' },
      { name: 'Google Flow', icon: 'fa-solid fa-film', color: '#34a853' },
      { name: 'Napkin AI', icon: 'fa-solid fa-diagram-project', color: '#f4b400' },
      { name: 'Lovable', icon: 'fa-solid fa-heart', color: '#ff5fa2' },
      { name: 'Grok', icon: 'fa-solid fa-bolt-lightning', color: '#f2f0eb' },
    ],
  },
]

export const services = [
  { name: 'Frontend', icon: 'fa-solid fa-laptop-code', text: 'Responsive, fast interfaces in React, HTML, CSS and JavaScript.' },
  { name: 'Backend', icon: 'fa-solid fa-server', text: 'APIs, authentication and databases that make the frontend real.' },
  { name: 'UI/UX', icon: 'fa-solid fa-pen-ruler', text: 'Wireframes, flows and polished prototypes designed in Figma.' },
  { name: 'Graphic design', icon: 'fa-solid fa-wand-magic-sparkles', text: 'Posters, social creatives and event branding in Canva.' },
]

export const experience = [
  {
    role: 'Web Development Intern',
    org: 'ASCENTech Information Technology Pvt. Ltd.',
    when: 'Internship',
    current: true,
    work: true,
    text: 'Worked on full-stack web development for company projects.',
    points: [
      'Built features in React JS',
      'Worked across the MERN stack — MongoDB, Express, React and Node.js',
      'Handled database work — schemas, queries and data for the app',
    ],
  },
  {
    role: 'Chairperson',
    org: 'CSI — Computer Society of India, SFIT',
    when: 'May 2026 – Present',
    current: true,
    text: 'Leading the CSI student chapter at SFIT.',
    points: [
      'Oversee committee activities and coordinate across domains',
      'Drive event planning and execution, and keep the chapter running smoothly',
    ],
  },
  {
    role: 'Organizer',
    org: 'GDG — Google Developer Groups, SFIT',
    when: 'Sept 2026 – Present',
    current: true,
    text: 'Running GDG SFIT’s committee and its technical events.',
    points: [
      'Manage committee operations and coordinate team members across domains',
      'Organize technical seminars, hands-on workshops, coding competitions and tech events',
    ],
  },
  {
    role: 'Creative Joint Head',
    org: 'CSI — Computer Society of India, SFIT',
    when: '2025 – 2026',
    text: 'Co-led the creative team for CSI SFIT.',
    points: [
      'Organized Mosaic 2025-26',
      'Managed the creative team and its work',
      'Designed UI/UX for chapter projects and events',
      'Made event posters and social media stories',
      'Supported event planning, props and on-ground execution',
    ],
  },
  {
    role: 'Graphics Joint Head',
    org: 'GDG — Google Developer Groups, SFIT',
    when: '2025 – 2026',
    text: 'Co-led the graphics team for GDG SFIT.',
    points: [
      'Helped organize HackX, a 24-hour national-level hackathon',
      'Managed the graphics team and its work',
      'Designed UI/UX for community projects and events',
      'Made event posters and social media stories',
    ],
  },
]

// category: 'web' | 'uiux' | 'graphics'
// link: '' shows "Link coming soon"
export const projects = [
  {
    title: 'SkillForge',
    category: 'web',
    text: 'Career platform for engineering students — resume ATS scoring, job skill-match %, skill-gap analysis with learning plans, interview and aptitude practice, and an AI career assistant.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'AI'],
    link: 'https://github.com/Tech-DSRathore/SkillForge',
    demo: 'https://skillforge-gamma-ten.vercel.app',
    icon: 'fa-solid fa-rocket',
    tint: '#f97316',
  },
  {
    title: 'LifeLink Blood Connect',
    category: 'web',
    text: 'Platform connecting hospitals, blood banks and donors for emergency blood requests and donation-camp coordination.',
    demo: 'https://lifelink-blood-connect.vercel.app/',
    tags: ['React', 'Supabase', 'Vercel'],
    link: 'https://github.com/Tech-DSRathore/lifelink-blood-connect',
    icon: 'fa-solid fa-droplet',
    tint: '#ff6b57',
  },
  {
    title: 'College Progress Assessment',
    category: 'web',
    text: 'ERP-style app for students, faculty, HODs and parents — PID login, attendance, marks dashboards, submissions and notices.',
    tags: ['React', 'MongoDB', 'In progress'],
    link: 'https://github.com/Tech-DSRathore/clg-progress-assessment',
    icon: 'fa-solid fa-graduation-cap',
    tint: '#4d6bff',
  },
  {
    title: 'iNotebook',
    category: 'web',
    text: 'Full-stack MERN notes app — JWT login, bcrypt-hashed passwords, notes CRUD, pinned important notes, tags, live search and dark mode.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    link: 'https://github.com/Tech-DSRathore/inotebook',
    demo: 'https://inotebook-sand.vercel.app/',
    icon: 'fa-solid fa-book',
    tint: '#8b5cf6',
  },
  {
    title: 'TextEnhancer',
    category: 'web',
    text: 'React text utility — uppercase and lowercase conversion, copy and clear, word and character count, reading time and dark mode.',
    tags: ['React', 'React Router', 'Bootstrap'],
    link: 'https://github.com/Tech-DSRathore/textenhancer',
    demo: 'https://textenhancer.vercel.app/',
    icon: 'fa-solid fa-font',
    tint: '#22b8a6',
  },
  {
    title: 'Blood Link — App UI/UX',
    category: 'uiux',
    text: 'UI/UX design for a blood-donation app — donor and request flows with a clickable Figma prototype.',
    tags: ['Figma', 'Prototype', 'Mobile'],
    link: 'https://www.figma.com/proto/K9Ys9oJYjGUFFgWHo6Xzcf/Untitled?node-id=2-2&p=f&t=oHSEwB9xRjdAUWMW-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2&show-proto-sidebar=1',
    icon: 'fa-solid fa-heart-pulse',
    tint: '#e5484d',
  },
  {
    title: 'Shoes — Animated Hero Section',
    category: 'uiux',
    text: 'Product hero section for a shoe brand with smooth Smart Animate transitions between products.',
    tags: ['Figma', 'Animation', 'Web'],
    link: 'https://www.figma.com/proto/LkqNpnMDEibK25z8zdf4kD/%F0%9F%91%9F-Shoes-Smooth-Animation-Hero-Section--Community-?node-id=1-14&t=O6aMhdmQ7Jax47Iv-1',
    icon: 'fa-solid fa-shoe-prints',
    tint: '#a259ff',
  },
  {
    title: 'Prime Energy Drink',
    category: 'uiux',
    text: 'Product showcase UI for the Prime energy drink — flavour-by-flavour display with an interactive Figma prototype.',
    tags: ['Figma', 'Prototype', 'Product UI'],
    link: 'https://www.figma.com/proto/koQInrgtn0OgRGZJ9Dp5cY/Untitled?node-id=3-30&starting-point-node-id=3%3A30&t=4SEvoZkavITQ7tLi-1',
    icon: 'fa-solid fa-bolt',
    tint: '#f4b400',
  },
  {
    title: 'Shoes E-commerce Website',
    category: 'uiux',
    text: 'E-commerce website UI for a shoe store — home, product listing and product pages.',
    tags: ['Figma', 'E-commerce', 'Web'],
    link: 'https://www.figma.com/design/uVR80gq9tCfwI4d1IbI1RX/E-COMMERCE-WEBSITE-UI-DESIGN--Community-?node-id=0-1&t=sckrigaey1Oh2e3E-1',
    icon: 'fa-solid fa-bag-shopping',
    tint: '#ff8a3d',
  },
  {
    title: 'HackX Instagram Grid',
    category: 'graphics',
    text: 'Instagram grid designed for HackX, a 24-hour national-level hackathon — a connected feed of announcement and event posts.',
    tags: ['Canva', 'Social media', 'Event branding'],
    link: 'https://canva.link/4ohid6xs77ijjlr',
    icon: 'fa-brands fa-instagram',
    tint: '#e1306c',
  },
  {
    title: 'Surjan Magazine',
    category: 'graphics',
    text: 'The Computer Engineering department magazine of SFIT — designed together with the team.',
    tags: ['Canva', 'Editorial design', 'Team project'],
    link: 'https://canva.link/17nydk8eluxyvfr',
    icon: 'fa-solid fa-book-open',
    tint: '#00c4cc',
  },
]

// Certificates — images live in /public/certs
export const certificates = [
  {
    title: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    via: 'Oracle University',
    date: 'December 2026',
    image: '/certs/oracle-agentic-ai.jpg',
    tint: '#c74634',
    skills: ['Agentic AI', 'AI agents', 'Valid until Dec 2028'],
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
    via: 'Forage',
    date: 'December 2026',
    image: '/certs/deloitte-technology.jpg',
    tint: '#86bc25',
    skills: ['Coding', 'Development'],
  },
  {
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata',
    via: 'Forage',
    date: 'June 2025',
    image: '/certs/tata-genai-data-analytics.jpg',
    tint: '#4a6db5',
    skills: ['Exploratory data analysis & risk profiling', 'Predicting delinquency with AI', 'Data storytelling', 'AI-driven collections strategy'],
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    via: 'Forage',
    date: 'June 2025',
    image: '/certs/deloitte-data-analytics.jpg',
    tint: '#86bc25',
    skills: ['Data analysis', 'Forensic technology'],
  },
]

export const achievements = [
  {
    title: 'CYBER CYPHER 4.0 — Hackathon Finalist',
    year: '2025',
    text: 'Selected as a finalist for an ADHD-friendly study and mentorship platform with AI-based mentor matching and personalized learning.',
  },
]
