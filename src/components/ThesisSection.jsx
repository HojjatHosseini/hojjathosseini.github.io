import React, { useState, useEffect } from 'react';
import { Layers, Sparkles, ShieldCheck, X, ChevronRight, Sliders, Info } from 'lucide-react';
import { thesisMeta } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';
import ThesisPillar1Lab from './interactives/ThesisPillar1Lab';
import ThesisPillar2Lab from './interactives/ThesisPillar2Lab';
import ThesisPillar3Lab from './interactives/ThesisPillar3Lab';
import ThesisPillar4Lab from './interactives/ThesisPillar4Lab';

const ACCENT_STYLES = {
  sky: {
    badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
    borderHover: 'hover:border-sky-500/60',
    button: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 hover:bg-sky-500 hover:text-slate-950',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    borderHover: 'hover:border-emerald-500/60',
    button: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500 hover:text-slate-950',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    borderHover: 'hover:border-amber-500/60',
    button: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500 hover:text-slate-950',
  },
  rose: {
    badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
    borderHover: 'hover:border-rose-500/60',
    button: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-500 hover:text-slate-950',
  },
};

export default function ThesisSection({ activeSkill, externalOpenPillar, clearExternalPillar }) {
  const [openPillarId, setOpenPillarId] = useState(null);
  const [showScope, setShowScope] = useState(false);

  useEffect(() => {
    if (externalOpenPillar) {
      setOpenPillarId(externalOpenPillar);
      clearExternalPillar?.();
    }
  }, [externalOpenPillar, clearExternalPillar]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenPillarId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openPillarId ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [openPillarId]);

  const activePillar = thesisMeta.pillars.find((p) => p.id === openPillarId);

  const renderLab = (id) => {
    switch (id) {
      case 'pillar-1':
        return <ThesisPillar1Lab />;
      case 'pillar-2':
        return <ThesisPillar2Lab />;
      case 'pillar-3':
        return <ThesisPillar3Lab />;
      case 'pillar-4':
        return <ThesisPillar4Lab />;
      default:
        return null;
    }
  };

  return (
    <section id="thesis" className="py-20 border-b border-slate-200/80 dark:border-slate-800/80 lab-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25">
              <Layers className="w-3.5 h-3.5" />
              <span>M.Sc. Thesis Flagship · 4 Interactive Technical Contributions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
              {thesisMeta.title}
            </h2>
            {thesisMeta.persianTitle && (
              <p dir="rtl" lang="fa" className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                {thesisMeta.persianTitle}
              </p>
            )}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {thesisMeta.summary}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Supervisors: {thesisMeta.supervisors.join(' & ')}</span>
              <span>·</span>
              <span>Advisor: {thesisMeta.advisor}</span>
              <span>·</span>
              <span>{thesisMeta.date}</span>
            </div>
          </div>

          <button
            onClick={() => setShowScope(!showScope)}
            className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-emerald-500/35 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-emerald-500/70 shadow-sm transition shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{showScope ? 'Hide Attribution & Scope (Table 1-1)' : 'View Attribution & Scope (Table 1-1)'}</span>
          </button>
        </div>

        {/* Scientific Scope & Rigor Drawer */}
        {showScope && (
          <div className="mb-10 rounded-2xl border border-emerald-500/30 bg-white dark:bg-[#1e293b] p-5 sm:p-6 shadow-lg">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-500" />
                  Transparent Boundary Between Prior Lab Assets &amp; Thesis Contributions (Table 1-1)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Evaluated with Repetition-Grouped Nested CV (no temporal window leakage) and frozen-weight 32-day Day-4 testing (N=1 amputee case study; causal stream replay, not closed-loop live motor trials).
                </p>
              </div>
              <button onClick={() => setShowScope(false)} aria-label="Close scope table" className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-mono uppercase">
                    <th className="py-2 pr-4">Domain</th>
                    <th className="py-2 pr-4">Pre-Existing Lab Infrastructure / Team Prior Art</th>
                    <th className="py-2">Original M.Sc. Thesis Contribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {thesisMeta.scopeTable.map((row) => (
                    <tr key={row.domain}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                        {row.domain}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-400">{row.existing}</td>
                      <td className="py-2.5 text-emerald-700 dark:text-emerald-300 font-medium">{row.contribution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4 Pillar Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {thesisMeta.pillars.map((pillar) => {
            const st = ACCENT_STYLES[pillar.accent];
            const isHighlighted =
              activeSkill &&
              pillar.skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
            const isDimmed = Boolean(activeSkill) && !isHighlighted;

            return (
              <div
                key={pillar.id}
                onClick={() => setOpenPillarId(pillar.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenPillarId(pillar.id);
                  }
                }}
                className={`group cursor-pointer rounded-2xl border bg-white dark:bg-[#1e293b] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-500/30'
                    : isDimmed
                    ? 'opacity-60 border-slate-200/80 dark:border-slate-800'
                    : `border-slate-200/90 dark:border-slate-700/80 ${st.borderHover}`
                }`}
              >
                <div className="relative h-44 bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-700/80">
                  <img
                    src={assetUrl(pillar.image)}
                    alt={pillar.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg border backdrop-blur-md ${st.badge}`}>
                      Pillar {pillar.number}
                    </span>
                    {isHighlighted && (
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500 text-slate-950">
                        Match: {activeSkill}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <span className="font-mono text-xs text-white font-semibold bg-slate-950/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15">
                      {pillar.headlineMetric}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{pillar.subtitle}</p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {pillar.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.skills.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ${st.button}`}
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Launch Lab</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Lab Modal */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPillarId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-slate-700 bg-white dark:bg-[#0f172a] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>M.Sc. Thesis Interactive Lab · Contribution {activePillar.number} of 04</span>
                </div>
                <h3 className="font-display font-bold text-base sm:text-xl text-slate-900 dark:text-white truncate">
                  {activePillar.title}
                </h3>
              </div>

              {/* Pillar Switcher Pills */}
              <div className="hidden lg:flex items-center gap-1.5">
                {thesisMeta.pillars.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setOpenPillarId(p.id)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs transition ${
                      p.id === openPillarId
                        ? 'bg-sky-500 text-slate-950 font-bold'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setOpenPillarId(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">{renderLab(activePillar.id)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
