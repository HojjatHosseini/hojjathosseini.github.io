import React, { useMemo } from 'react';
import { X } from 'lucide-react';
import { skillGroups, profile, thesisMeta, publications, projects } from '../data/portfolioData';

const LEVEL_DOT = {
  High: 'bg-accent',
  Med: 'bg-clay',
  Low: 'bg-muted/60',
  'Med/Low': 'bg-muted/60',
};

export default function TimelineSkills({ activeSkill, setActiveSkill }) {
  const matchCounts = useMemo(() => {
    if (!activeSkill) return null;
    const match = (arr) => arr?.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
    return {
      thesis: thesisMeta.pillars.filter((p) => match(p.skills)).length,
      pubs: publications.filter((p) => match(p.skills)).length,
      projects: projects.filter((p) => match(p.skills)).length,
    };
  }, [activeSkill]);

  return (
    <section id="skills" className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Verified Stack · Click any skill to highlight matching work above
            </p>
            <h2 className="font-serif text-3xl font-medium text-ink tracking-tight">
              Skills &amp; Languages
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent" /> High
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-clay" /> Intermediate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-muted/60" /> Foundational
            </span>
          </div>
        </div>

        {activeSkill && matchCounts && (
          <div className="rounded-xl border border-accent/35 bg-accent/10 px-4 py-3 text-xs font-mono text-ink flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span>
                Highlighting: <strong className="text-accent">{activeSkill}</strong>
              </span>
              <a href="#thesis" className="px-2 py-0.5 rounded bg-surface border border-line hover:border-accent">
                Thesis ({matchCounts.thesis}) ↑
              </a>
              <a href="#publications" className="px-2 py-0.5 rounded bg-surface border border-line hover:border-accent">
                Papers ({matchCounts.pubs}) ↑
              </a>
              <a href="#projects" className="px-2 py-0.5 rounded bg-surface border border-line hover:border-accent">
                Projects ({matchCounts.projects}) ↑
              </a>
            </div>
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-white dark:text-[#14171a] font-medium"
            >
              <X className="w-3 h-3" /> Clear
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.group}
              className="rounded-xl border border-line bg-surface p-5 space-y-3"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((sk) => {
                  const active = activeSkill === sk.name;
                  return (
                    <button
                      key={sk.name}
                      type="button"
                      onClick={() => setActiveSkill(active ? null : sk.name)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition ${
                        active
                          ? 'bg-accent text-white dark:text-[#14171a] border-accent font-medium'
                          : 'bg-bg text-ink border-line hover:border-accent/60'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          active ? 'bg-white dark:bg-[#14171a]' : LEVEL_DOT[sk.level]
                        }`}
                      />
                      <span>{sk.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Calm Languages Bar */}
        <div className="rounded-xl border border-line bg-surface px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="font-mono uppercase tracking-wider text-[11px] text-muted">Languages</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            {profile.languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2">
                <strong className="text-ink font-medium">{lang.name}:</strong>
                <span className="text-muted">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
