import React, { useState, useEffect } from 'react';
import { BookOpen, Code2, Copy, Check, Sliders, X, ExternalLink, Sparkles, ArrowUpRight, UserCheck } from 'lucide-react';
import { publications } from '../data/portfolioData';
import SodfnnPaperLab from './interactives/SodfnnPaperLab';
import EmulatorPaperLab from './interactives/EmulatorPaperLab';
import IcromPaperLab from './interactives/IcromPaperLab';

const STATUS_BADGE = {
  Published: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'Under Review': 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  'In Preparation': 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
};

export default function PublicationsSection({ activeSkill, onOpenThesisPillar }) {
  const [filter, setFilter] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [openPaper, setOpenPaper] = useState(null);

  const filters = ['All', 'First Author', 'Journal', 'Conference', 'XAI / Fuzzy', 'KMG Hardware'];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenPaper(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openPaper ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [openPaper]);

  const filtered = publications.filter((pub) => {
    if (filter === 'All') return true;
    return pub.type === filter || pub.tags.includes(filter);
  });

  const copyBib = (pub) => {
    navigator.clipboard?.writeText(pub.bibtex);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const renderPaperLab = (key) => {
    if (key === 'sodfnn') return <SodfnnPaperLab />;
    if (key === 'emulator') return <EmulatorPaperLab />;
    if (key === 'icrom') return <IcromPaperLab />;
    return null;
  };

  const highlightName = (authors) => {
    return authors.split(/(Hojjat Hosseini)/g).map((part, i) =>
      part === 'Hojjat Hosseini' ? (
        <strong key={i} className="text-slate-900 dark:text-white underline decoration-sky-500/60 underline-offset-2">
          {part}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <section id="publications" className="py-20 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Research Publications &amp; Explicit Author Attribution</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
              Publications &amp; Interactive Demos
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Each entry explicitly states authorship rank and my specific contribution alongside FUMCARE collaborators. Launch interactive visuals to inspect mechanisms and benchmark data.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                  filter === f
                    ? 'bg-sky-500 text-slate-950 border-sky-500 font-semibold'
                    : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-500/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {filtered.map((pub) => {
            const isHighlighted =
              activeSkill &&
              pub.skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
            const isDimmed = Boolean(activeSkill) && !isHighlighted;
            const isFirstAuthor = pub.authorRole?.startsWith('1st');

            return (
              <article
                key={pub.id}
                className={`rounded-2xl border bg-white dark:bg-[#1e293b] p-5 sm:p-6 transition ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-500/30 shadow-lg'
                    : isDimmed
                    ? 'opacity-60 border-slate-200/80 dark:border-slate-800'
                    : 'border-slate-200/90 dark:border-slate-700/80 hover:border-sky-500/40'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {pub.authorRole && (
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md border ${
                            isFirstAuthor
                              ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          <UserCheck className="w-3 h-3" />
                          {pub.authorRole}
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md border ${
                          STATUS_BADGE[pub.status] || STATUS_BADGE['Under Review']
                        }`}
                      >
                        {pub.status}
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {pub.venue} · {pub.year}
                      </span>
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {isHighlighted && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500 text-slate-950">
                          Match: {activeSkill}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {highlightName(pub.authors)}
                    </p>

                    {pub.myContribution && (
                      <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/60 px-3.5 py-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-800 dark:text-slate-100 font-mono">Role &amp; Credit: </strong>
                        {pub.myContribution}
                      </div>
                    )}

                    <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {pub.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Column */}
                  <div className="flex flex-row flex-wrap lg:flex-col gap-2 shrink-0 lg:w-52">
                    {pub.hasInteractive && (
                      <button
                        onClick={() => setOpenPaper(pub)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 shadow-md shadow-sky-500/20 transition"
                      >
                        <Sliders className="w-4 h-4" />
                        <span>Explore Interactive Visual</span>
                      </button>
                    )}

                    {pub.linkedThesisPillar && (
                      <button
                        onClick={() => onOpenThesisPillar(pub.linkedThesisPillar)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-slate-950 transition"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        <span>Open Taguchi Sandbox</span>
                      </button>
                    )}

                    {pub.codeUrl && (
                      <a
                        href={pub.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/50 transition"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>{pub.authorRole?.startsWith('1st') ? 'GitHub Code' : 'Team GitHub Repo'}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    )}

                    {pub.paperUrl && (
                      <a
                        href={pub.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/50 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Read Paper (DOI)</span>
                      </a>
                    )}

                    <button
                      onClick={() => copyBib(pub)}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-sky-500/50 transition"
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">BibTeX Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Paper Interactive Modal */}
      {openPaper && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPaper(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-slate-700 bg-white dark:bg-[#0f172a] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Paper Visual · {openPaper.venue} ({openPaper.year})</span>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
                  {openPaper.title}
                </h3>
              </div>
              <button
                onClick={() => setOpenPaper(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">{renderPaperLab(openPaper.interactiveKey)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
