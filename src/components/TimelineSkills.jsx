import React, { useMemo } from 'react';
import { Award, Briefcase, GraduationCap, Filter, ExternalLink, X } from 'lucide-react';
import { timeline, skillGroups, profile, thesisMeta, publications, projects } from '../data/portfolioData';

const TYPE_META = {
  Education: { icon: GraduationCap, cls: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30' },
  Experience: { icon: Briefcase, cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30' },
  Award: { icon: Award, cls: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30' },
};

const LEVEL_DOT = {
  High: 'bg-emerald-500',
  Med: 'bg-sky-400',
  Low: 'bg-slate-400',
  'Med/Low': 'bg-slate-400',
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
    <section id="cv" className="py-20 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Timeline Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Curriculum Vitae
              </div>
              <h2 className="mt-1 text-3xl font-display font-bold text-slate-900 dark:text-white">
                Education, Research &amp; Honors
              </h2>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-6">
              {timeline.map((item, idx) => {
                const meta = TYPE_META[item.type] || TYPE_META.Experience;
                const Icon = meta.icon;
                return (
                  <div
                    key={idx}
                    className="relative rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#1e293b] p-5"
                  >
                    <span
                      className={`absolute -left-[35px] top-5 w-7 h-7 rounded-full border flex items-center justify-center bg-white dark:bg-[#0f172a] ${meta.cls}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${meta.cls}`}>
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{item.period}</span>
                    </div>

                    <h3 className="mt-2 font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <div className="text-xs sm:text-sm font-medium text-sky-600 dark:text-sky-400 flex flex-wrap items-center gap-2">
                      {item.orgUrl ? (
                        <a
                          href={item.orgUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>{item.org}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span>{item.org}</span>
                      )}
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500 dark:text-slate-400 font-normal">{item.location}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Skill Matrix Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" />
                <span>Interactive Skill Cross-Filter</span>
              </div>
              <h2 className="mt-1 text-3xl font-display font-bold text-slate-900 dark:text-white">
                Verified Technical Stack
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Click any chip to highlight matching thesis pillars, publications, and engineering builds above.
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> High Proficiency
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400" /> Intermediate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400" /> Foundational
                </span>
              </div>
            </div>

            {activeSkill && matchCounts && (
              <div className="rounded-xl bg-sky-500/15 border border-sky-500/35 px-4 py-3 text-xs font-mono text-sky-800 dark:text-sky-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span>
                    Filter: <strong>{activeSkill}</strong>
                  </span>
                  <button
                    onClick={() => setActiveSkill(null)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500 text-slate-950 font-semibold"
                  >
                    <X className="w-3 h-3" /> Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <a href="#thesis" className="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-sky-500/30 hover:border-sky-400">
                    Thesis ({matchCounts.thesis}) ↑
                  </a>
                  <a href="#publications" className="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-sky-500/30 hover:border-sky-400">
                    Papers ({matchCounts.pubs}) ↑
                  </a>
                  <a href="#projects" className="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-sky-500/30 hover:border-sky-400">
                    Projects ({matchCounts.projects}) ↑
                  </a>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {skillGroups.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#1e293b] p-5"
                >
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-3">
                    {group.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((sk) => {
                      const active = activeSkill === sk.name;
                      return (
                        <button
                          key={sk.name}
                          onClick={() => setActiveSkill(active ? null : sk.name)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
                            active
                              ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold shadow'
                              : 'bg-slate-50 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-sky-500/60'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-slate-950' : LEVEL_DOT[sk.level]}`} />
                          <span>{sk.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Languages Card */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#1e293b] p-5">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-2.5">Languages</h3>
                <div className="space-y-2 text-xs">
                  {profile.languages.map((lang) => (
                    <div key={lang.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">{lang.name}</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400 sm:text-right">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
