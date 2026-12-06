import React, { useState, useEffect } from 'react';
import { Sun, Moon, FileDown, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

const NAV_LINKS = [
  { id: 'thesis', label: 'Thesis', href: '#thesis' },
  { id: 'publications', label: 'Publications', href: '#publications' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'cv', label: 'CV & Skills', href: '#cv' },
];

export default function Navbar({ darkMode, setDarkMode, activeSkill, setActiveSkill }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-white/[0.08] bg-white/85 dark:bg-[#050507]/85 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-zinc-900 dark:bg-zinc-900 border border-zinc-300 dark:border-white/15 flex items-center justify-center font-mono text-[11px] font-bold text-zinc-100 group-hover:border-white/40 transition">
            HH
          </div>
          <span className="font-display font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight text-sm">
            {profile.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  isActive
                    ? 'text-zinc-950 bg-zinc-200/80 dark:text-white dark:bg-white/[0.09]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {activeSkill && (
            <button
              onClick={() => setActiveSkill(null)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition"
              title="Clear skill filter"
            >
              <span>Filter: {activeSkill}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          <a
            href={assetUrl(profile.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 transition"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume PDF</span>
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="p-1.5 rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25 transition"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="md:hidden p-1.5 rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#050507] px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.05]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={assetUrl(profile.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-sky-600 dark:text-sky-400"
          >
            <FileDown className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
