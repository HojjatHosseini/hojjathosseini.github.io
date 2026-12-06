import React, { useMemo, useState } from 'react';
import { Award, Briefcase, GraduationCap, ExternalLink, X, ChevronDown } from 'lucide-react';
import { timeline, skillGroups, profile, thesisMeta, publications, projects } from '../data/portfolioData';

const TYPE_META = {
  Education: { icon: GraduationCap, cls: 'text-sky-600 dark:text-sky-400' },
  Experience: { icon: Briefcase, cls: 'text-emerald-600 dark:text-emerald-400' },
  Award: { icon: Award, cls: 'text-amber-600 dark:text-amber-400' },
};

const LEVEL_DOT = {
  High: 'bg-emerald-400',
  Med: 'bg-sky-400',
  Low: 'bg-zinc-500',
  'Med/Low': 'bg-zinc-500',
};

export default function TimelineSkills({ activeSkill, setActiveSkill }) {
  const [expandedTimelineIdx, setExpandedTimelineIdx] = useState(null);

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
    <section id="cv" className="py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Compact CV Timeline Column (Click any row to expand summary) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-sky-600 dark:text-sky-400">
                Curriculum Vitae · Click item to expand details
              </div>
              <h2 className="mt-1 text-2xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
                Education, Research &amp; Honors
              </h2>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/90 dark:bg-[#09090c]/95 divide-y divide-zinc-200 dark:divide-white/[0.07] overflow-hidden">
              {timeline.map((item, idx) => {
                const meta = TYPE_META[item.type] || TYPE_META.Experience;
                const Icon = meta.icon;
                const isOpen = expandedTimelineIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setExpandedTimelineIdx(isOpen ? null : idx)}
                      className="w-full text-left px-4 py-3.5 hover:bg-zinc-50 dark:hover:bg-white/[0.025] transition flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${meta.cls}`} />
                        <div className="min-w-0">
                          <div className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                            {item.title}
                          </div>
                          <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 flex flex-wrap items-center gap-1.5">
                            {item.orgUrl ? (
                              <a
                                href={item.orgUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline"
                              >
                                <span>{item.org}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span>{item.org}</span>
                            )}
                            <span>·</span>
                            <span>{item.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {item.period}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isOpen ? 'rotate-180 text-sky-400' : ''}`} />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-3.5 pl-11 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed bg-zinc-50/70 dark:bg-[#0c0c10] pt-2 border-t border-zinc-200/70 dark:border-white/[0.05]">
                        {item.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Minimalist Skill Cross-Filter Column */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Verified Stack · Click skill to highlight
              </div>
              <h2 className="mt-1 text-2xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
                Skills &amp; Languages
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> High Proficiency
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Intermediate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" /> Foundational
                </span>
              </div>
            </div>

            {activeSkill && matchCounts && (
              <div className="rounded-lg bg-sky-500/10 border border-sky-500/30 px-3.5 py-2.5 text-xs font-mono text-sky-700 dark:text-sky-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span>
                    Filter: <strong>{activeSkill}</strong>
                  </span>
                  <button
                    onClick={() => setActiveSkill(null)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500 text-zinc-950 font-semibold"
                  >
                    <X className="w-3 h-3" /> Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <a href="#thesis" className="px-2 py-0.5 rounded bg-white/80 dark:bg-zinc-950 border border-sky-500/30 hover:border-sky-400">
                    Thesis ({matchCounts.thesis}) ↑
                  </a>
                  <a href="#publications" className="px-2 py-0.5 rounded bg-white/80 dark:bg-zinc-950 border border-sky-500/30 hover:border-sky-400">
                    Papers ({matchCounts.pubs}) ↑
                  </a>
                  <a href="#projects" className="px-2 py-0.5 rounded bg-white/80 dark:bg-zinc-950 border border-sky-500/30 hover:border-sky-400">
                    Projects ({matchCounts.projects}) ↑
                  </a>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {skillGroups.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#09090c] p-4"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                    {group.group}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((sk) => {
                      const active = activeSkill === sk.name;
                      return (
                        <button
                          key={sk.name}
                          onClick={() => setActiveSkill(active ? null : sk.name)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border transition ${
                            active
                              ? 'bg-sky-500 text-zinc-950 border-sky-500 font-bold'
                              : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-white/30'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-zinc-950' : LEVEL_DOT[sk.level]}`} />
                          <span>{sk.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#09090c] p-4 space-y-2 text-xs">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Languages
                </h3>
                {profile.languages.map((lang) => (
                  <div key={lang.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{lang.name}</span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
