import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { api } from '../services/api';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import TechMarquee from '../components/TechMarquee';
import Timeline from '../components/Timeline';
import About from '../components/About';
import Contact from '../components/Contact';

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resumeUrl, setResumeUrl] = useState('/resume.pdf');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => {
    let active = true;
    Promise.all([api.getProjects(), api.getSkills(), api.getSettings().catch(() => null)])
      .then(([projData, skillData, settingsData]) => {
        if (!active) return;
        setProjects(projData);
        setSkills(skillData);
        if (settingsData?.resumeUrl) {
          setResumeUrl(settingsData.resumeUrl);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to reach API');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="relative bg-[#070709]">
      {/* Left Edge Vermilion Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY, transformOrigin: 'top' }}
        className="fixed bottom-0 left-0 top-0 z-40 w-[3px] bg-[#FF4D1C]"
      />

      <Hero projectCount={projects.length} skillCount={skills.length} resumeUrl={resumeUrl} />
      <Projects
        projects={projects}
        skillCount={skills.length}
        loading={loading}
        error={error}
      />
      <TechMarquee skills={skills} />
      <Timeline skillCount={skills.length} />
      <About skills={skills} loading={loading} error={error} />
      <Contact />
    </main>
  );
}
