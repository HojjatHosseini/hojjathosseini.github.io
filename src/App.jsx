import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import ThesisSection from './components/ThesisSection';
import PublicationsSection from './components/PublicationsSection';
import ProjectsGallery from './components/ProjectsGallery';
import TimelineSkills from './components/TimelineSkills';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSkill, setActiveSkill] = useState(null);
  const [externalOpenPillar, setExternalOpenPillar] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const handleOpenThesisPillar = (pillarId) => {
    setExternalOpenPillar(pillarId);
    const el = document.getElementById('thesis');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSkill={activeSkill}
        setActiveSkill={setActiveSkill}
      />
      <main className="flex-1">
        <HeroCanvas darkMode={darkMode} />
        <ThesisSection
          activeSkill={activeSkill}
          externalOpenPillar={externalOpenPillar}
          clearExternalPillar={() => setExternalOpenPillar(null)}
        />
        <PublicationsSection
          activeSkill={activeSkill}
          onOpenThesisPillar={handleOpenThesisPillar}
        />
        <ProjectsGallery activeSkill={activeSkill} />
        <TimelineSkills activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
      </main>
      <Footer />
    </div>
  );
}
