import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import InteractiveCvWorkspace from './components/InteractiveCvWorkspace';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedKey, setSelectedKey] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('item') || null;
    }
    return null;
  });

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
    <div id="top" className="min-h-screen flex flex-col bg-bg text-ink">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSkill={activeSkill}
        setActiveSkill={setActiveSkill}
        onResetSelection={() => setSelectedKey(null)}
      />
      <main className="flex-1">
        <InteractiveCvWorkspace
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
          selectedKey={selectedKey}
          setSelectedKey={setSelectedKey}
        />
      </main>
      <Footer />
    </div>
  );
}
