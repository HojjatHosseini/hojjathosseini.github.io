import React, { useState, useEffect } from 'react';
import { Sun, Moon, FileDown, Menu, X, Cpu } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

const NAV_LINKS = [
  { id: 'thesis', label: 'M.Sc. Thesis', href: '#thesis' },
  { id: 'publications', label: 'Publications', href: '#publications' },
  { id: 'projects', label: 'Hardware & CAD', href: '#projects' },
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
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0f172a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 border border-sky-500/30 flex items-center justify-center text-sky-500 dark:text-sky-400 group-hover:scale-105 transition">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-slate-900 dark:text-white tracking-tight text-sm sm:text-base">
              {profile.name}
            </div>
            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              FUMCARE · Bionics &amp; XAI
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'text-sky-600 dark:text-sky-400 bg-sky-500/10'
                    : 'text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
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
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition"
              title="Clear skill filter"
            >
              <span>Filter: {activeSkill}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <a
            href={assetUrl(profile.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 hover:opacity-90 transition"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>CV PDF</span>
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/50 transition"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.label}
            </a>
          ))}
          <a
            href={assetUrl(profile.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-sky-600 dark:text-sky-400"
          >
            <FileDown className="w-4 h-4" />
            Download Full CV (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
