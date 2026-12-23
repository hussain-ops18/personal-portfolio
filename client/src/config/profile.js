/**
 * Centralized personal profile & editorial portfolio metadata.
 */
export const PROFILE = {
  name: 'Khadhar Hussain',
  firstName: 'Khadhar',
  lastName: 'Hussain.',
  initials: 'KH',
  role: 'AI & Data Science · Full-Stack Builder',
  tagline:
    'I build full-stack web apps, scalable REST APIs, and AI-assisted workflows that actually ship. B.Tech AI & Data Science student at St. Joseph College of Engineering.',
  availability: 'OPEN TO INTERNSHIPS',
  location: 'BASED IN CHENNAI, INDIA',
  email: 'smeeran328@gmail.com',
  resumeUrl: '/resume.pdf',

  photos: {
    hero: '/images/hero-cutout.png',
    heroAlt: 'Portrait of Khadhar Hussain',
    avatar: '/images/pic8.png',
    about: '/images/pic3.png',
    aboutAlt: 'Khadhar Hussain — B.Tech AI & Data Science student',
    contact: '/images/pic7.png',
    contactAlt: 'Khadhar Hussain',
  },

  about: {
    headingLead: 'NOT JUST CODE.',
    headingAccent: 'CODE THAT SHIPS.',
    leftColumn:
      "I'm a B.Tech Artificial Intelligence & Data Science student at St. Joseph College of Engineering in Chennai, focused on building reliable full-stack applications and intelligent backend systems.",
    rightColumn:
      'Most days that means React, Tailwind, and Framer Motion on the frontend, Node.js, Express, and MongoDB on the backend, and Python & Machine Learning models wherever smart automation helps.',
    education: {
      degree: 'B.Tech · AI & Data Science',
      institution: 'St. Joseph College of Engineering, Chennai',
    },
    principles: [
      {
        num: '01',
        title: 'Test what can silently break',
        detail: 'Validation, JWT guards, schema constraints, and automated API checks on every route.',
      },
      {
        num: '02',
        title: 'AI & Data in the loop',
        detail: 'Combining Python, Machine Learning, and clean REST APIs to solve real problems.',
      },
      {
        num: '03',
        title: 'Ship, then polish',
        detail: 'Get a real end-to-end build live on Vercel & Render first, then refine the craft.',
      },
      {
        num: '04',
        title: 'Keep practising',
        detail: 'Data structures, SQL, system design, and full-stack architecture every single week.',
      },
    ],
    quote:
      "SHIP THE FEATURE. THEN WRITE THE TEST THAT PROVES IT CAN'T SILENTLY BREAK.",
  },

  trackRecord: [
    {
      role: 'Full-Stack Developer Intern',
      meta: 'REACT · EXPRESS · MONGODB · VERCEL & RENDER',
      badge: '2026',
    },
    {
      role: 'AI & Data Science Undergrad',
      meta: 'ST. JOSEPH COLLEGE OF ENGINEERING · CHENNAI',
      badge: 'B.TECH',
    },
    {
      role: 'MERN Portfolio & Admin CMS',
      meta: 'DYNAMIC PROJECTS · SKILLS · RESUME UPLOAD · INBOX',
      badge: 'LIVE',
    },
    {
      role: 'Python & ML Builder',
      meta: 'DATA SCIENCE · REST APIS · AUTOMATION WORKFLOWS',
      badge: 'NOW',
    },
  ],

  socials: {
    github: 'https://github.com/hussain-ops18',
    githubHandle: 'hussain-ops18',
    linkedin: 'https://www.linkedin.com/in/khadhar-hussain-87a858397',
    linkedinHandle: 'in/khadhar-hussain',
    twitter: 'https://x.com/yourusername',
  },
};
