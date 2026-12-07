import React, { useState, useEffect } from 'react';
import { Sun, Moon, FileDown, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
];

export default function Navbar({ darkMode, setDarkMode, activeSkill, setActiveSkill, onResetSelection }) {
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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={() => onResetSelection && onResetSelection()}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-7 h-7 rounded-lg bg-accent text-white dark:text-[#14171a] font-serif font-semibold text-xs flex items-center justify-center">
            HH
          </span>
          <span className="font-serif font-medium text-ink text-base tracking-tight">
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
                    ? 'bg-subtle text-ink'
                    : 'text-muted hover:text-ink hover:bg-subtle/60'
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
              type="button"
              onClick={() => setActiveSkill(null)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-accent/15 text-accent border border-accent/30 hover:bg-accent/25 transition"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-surface text-ink hover:border-accent/60 transition"
          >
            <FileDown className="w-3.5 h-3.5 text-accent" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-line bg-surface text-muted hover:text-ink hover:border-accent/50 transition text-xs"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-clay" /> : <Moon className="w-3.5 h-3.5 text-accent" />}
            <span className="hidden sm:inline font-mono text-[11px]">{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="md:hidden p-1.5 rounded-md border border-line bg-surface text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-surface px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-sm text-ink hover:bg-subtle"
            >
              {item.label}
            </a>
          ))}
          <a
            href={assetUrl(profile.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-accent"
          >
            <FileDown className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
