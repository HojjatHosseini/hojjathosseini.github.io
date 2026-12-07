import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import DualTimeline from './components/DualTimeline';
import ProjectsGallery from './components/ProjectsGallery';
import TimelineSkills from './components/TimelineSkills';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [activeSkill, setActiveSkill] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSkill={activeSkill}
        setActiveSkill={setActiveSkill}
      />
      <main className="flex-1">
        <HeroCanvas />
        <DualTimeline activeSkill={activeSkill} />
        <ProjectsGallery activeSkill={activeSkill} />
        <TimelineSkills activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
      </main>
      <Footer />
    </div>
  );
}
