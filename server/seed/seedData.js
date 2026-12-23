import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';

export const DEFAULT_PROJECTS = [
  {
    title: 'Full-Stack Developer Portfolio',
    summary: 'Dynamic MERN portfolio with 3D Bento UI, dark/light theming, and JWT admin CMS.',
    description:
      'Built a production-ready personal portfolio powered by React, Vite, Tailwind CSS, Framer Motion, Express.js, and MongoDB. Features dynamic project & skill management via an authenticated Admin Dashboard, visitor contact inbox persistence, and responsive 3D hover tilt cards.',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB'],
    category: 'Full-Stack',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://example.com/portfolio',
    repoUrl: 'https://github.com/hussain-ops18/personal-portfolio',
    featured: true,
    order: 1,
  },
  {
    title: 'TaskFlow Team Board',
    summary: 'Real-time Kanban task organizer with role-based workspaces and REST API.',
    description:
      'Designed and implemented a collaborative Kanban task manager supporting drag-and-drop columns, priority tags, due-date reminders, and MongoDB persistence with Express validation.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    category: 'Full-Stack',
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://example.com/taskflow',
    repoUrl: 'https://github.com/hussain-ops18/taskflow',
    featured: true,
    order: 2,
  },
  {
    title: 'WeatherPulse Analytics UI',
    summary: 'Responsive 7-day forecast & air quality dashboard with interactive charts.',
    description:
      'Created a crisp frontend weather analytics web app consuming live meteorological APIs, featuring city search history, hourly temperature trends, and adaptive dark/light themes.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'REST API'],
    category: 'Frontend',
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://example.com/weatherpulse',
    repoUrl: 'https://github.com/hussain-ops18/weatherpulse',
    featured: false,
    order: 3,
  },
  {
    title: 'ShortLink URL & Click API',
    summary: 'High-speed link shortener microservice with analytics & rate limiting.',
    description:
      'Engineered an Express & MongoDB backend service generating collision-resistant short codes, tracking referral & timestamp analytics, and enforcing API rate limits.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Helmet'],
    category: 'Backend',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
    liveUrl: '',
    repoUrl: 'https://github.com/hussain-ops18/shortlink-api',
    featured: false,
    order: 4,
  },
];

export const DEFAULT_SKILLS = [
  { name: 'React.js', category: 'Frontend', level: 'Advanced', order: 1 },
  { name: 'HTML5 & CSS3', category: 'Frontend', level: 'Advanced', order: 2 },
  { name: 'JavaScript (ES6+)', category: 'Frontend', level: 'Advanced', order: 3 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced', order: 4 },
  { name: 'Node.js', category: 'Backend', level: 'Intermediate', order: 5 },
  { name: 'Express.js', category: 'Backend', level: 'Intermediate', order: 6 },
  { name: 'Python', category: 'Backend', level: 'Advanced', order: 7 },
  { name: 'REST APIs', category: 'Backend', level: 'Intermediate', order: 8 },
  { name: 'MongoDB', category: 'Database', level: 'Intermediate', order: 9 },
  { name: 'SQL', category: 'Database', level: 'Intermediate', order: 10 },
  { name: 'Machine Learning', category: 'Tools', level: 'Intermediate', order: 11 },
  { name: 'Data Science', category: 'Tools', level: 'Intermediate', order: 12 },
  { name: 'Git & GitHub', category: 'Tools', level: 'Advanced', order: 13 },
];

export async function seedIfEmpty() {
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(DEFAULT_PROJECTS);
  }

  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany(DEFAULT_SKILLS);
  }

  return {
    projectsSeeded: projectCount === 0 ? DEFAULT_PROJECTS.length : 0,
    skillsSeeded: skillCount === 0 ? DEFAULT_SKILLS.length : 0,
  };
}

const isCliRun = process.argv[1] && process.argv[1].endsWith('seedData.js');
if (isCliRun) {
  connectDB()
    .then(seedIfEmpty)
    .then((result) => {
      console.log('Seed completed:', result);
      return mongoose.disconnect();
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
