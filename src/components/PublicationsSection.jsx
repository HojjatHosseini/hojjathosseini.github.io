import React, { useState, useEffect } from 'react';
import { Code2, Copy, Check, Sliders, X, ExternalLink, ArrowUpRight, ChevronDown, UserCheck } from 'lucide-react';
import { publications } from '../data/portfolioData';
import SodfnnPaperLab from './interactives/SodfnnPaperLab';
import EmulatorPaperLab from './interactives/EmulatorPaperLab';
import IcromPaperLab from './interactives/IcromPaperLab';

const STATUS_DOT = {
  Published: 'text-emerald-600 dark:text-emerald-400',
  'Under Review': 'text-sky-600 dark:text-sky-400',
  'In Preparation': 'text-amber-600 dark:text-amber-400',
};

export default function PublicationsSection({ activeSkill, onOpenThesisPillar }) {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [openPaper, setOpenPaper] = useState(null);

  const filters = ['All', 'First Author', 'Journal', 'Conference'];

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

  const copyBib = (e, pub) => {
    e.stopPropagation();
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
        <strong key={i} className="text-zinc-900 dark:text-zinc-100 underline decoration-sky-500/60 underline-offset-2 font-medium">
          {part}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <section id="publications" className="py-14 border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Publications · Click row to expand role &amp; highlights
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
              Research Publications &amp; Demos
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition border ${
                  filter === f
                    ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100 font-semibold'
                    : 'bg-white dark:bg-[#0b0b0f] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/25'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/90 dark:bg-[#09090c]/95 divide-y divide-zinc-200 dark:divide-white/[0.07] overflow-hidden">
          {filtered.map((pub) => {
            const isExpanded = expandedId === pub.id;
            const isHighlighted =
              activeSkill &&
              pub.skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
            const isDimmed = Boolean(activeSkill) && !isHighlighted;
            const isFirstAuthor = pub.authorRole?.startsWith('1st');

            return (
              <article
                key={pub.id}
                className={`transition ${
                  isHighlighted ? 'bg-sky-500/[0.06]' : isDimmed ? 'opacity-45' : ''
                }`}
              >
                {/* Compact CV Row */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isExpanded ? null : pub.id);
                    }
                  }}
                  className="px-4 sm:px-5 py-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-white/[0.025] transition flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${
                          isFirstAuthor
                            ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/35 font-semibold'
                            : 'bg-zinc-100 dark:bg-white/[0.05] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-white/10'
                        }`}
                      >
                        <UserCheck className="w-3 h-3" />
                        {pub.authorRole}
                      </span>
                      <span className={`font-semibold ${STATUS_DOT[pub.status] || 'text-zinc-400'}`}>
                        {pub.status}
                      </span>
                      <span className="text-zinc-400 dark:text-zinc-500">·</span>
                      <span className="text-zinc-500 dark:text-zinc-400">
                        {pub.venue} ({pub.year})
                      </span>
                      {isHighlighted && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500 text-zinc-950">
                          {activeSkill}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {highlightName(pub.authors)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {pub.hasInteractive && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenPaper(pub);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-zinc-900 text-white dark:bg-sky-500 dark:text-zinc-950 hover:opacity-90 transition"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </button>
                    )}

                    {pub.linkedThesisPillar && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenThesisPillar(pub.linkedThesisPillar);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border border-emerald-500/35 text-emerald-600 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 transition"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>Taguchi Lab</span>
                      </button>
                    )}

                    {pub.codeUrl && (
                      <a
                        href={pub.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-white/30 transition"
                        title={pub.authorRole?.startsWith('1st') ? 'GitHub Code' : 'Team GitHub Repo'}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}

                    {pub.paperUrl && (
                      <a
                        href={pub.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-white/30 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>DOI</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={(e) => copyBib(e, pub)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
                      title="Copy BibTeX"
                    >
                      {copiedId === pub.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Bib</span>
                    </button>

                    <span className="p-1.5 text-zinc-400">
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180 text-sky-400' : ''}`} />
                    </span>
                  </div>
                </div>

                {/* Expandable Details Drawer Inside the Option */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-[#0c0c10] space-y-3">
                    {pub.myContribution && (
                      <div className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-950/90 px-3 py-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="font-mono text-zinc-900 dark:text-white">Role &amp; Credit: </strong>
                        {pub.myContribution}
                      </div>
                    )}
                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                      {pub.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Paper Interactive Modal */}
      {openPaper && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPaper(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#08080a] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0d0d11] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                  Interactive Paper Explainer · {openPaper.venue} ({openPaper.year})
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-zinc-900 dark:text-white truncate">
                  {openPaper.title}
                </h3>
              </div>
              <button
                onClick={() => setOpenPaper(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">{renderPaperLab(openPaper.interactiveKey)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
