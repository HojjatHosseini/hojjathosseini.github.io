import React, { useState, useEffect } from 'react';
import { ShieldCheck, X, ChevronRight, Sliders, Info } from 'lucide-react';
import { thesisMeta } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';
import ThesisPillar1Lab from './interactives/ThesisPillar1Lab';
import ThesisPillar2Lab from './interactives/ThesisPillar2Lab';
import ThesisPillar3Lab from './interactives/ThesisPillar3Lab';
import ThesisPillar4Lab from './interactives/ThesisPillar4Lab';

const DOT_STYLES = {
  sky: 'bg-sky-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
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
    <section id="thesis" className="py-14 border-b border-zinc-200 dark:border-white/[0.08] lab-grid-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Clean CV Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-widest text-sky-600 dark:text-sky-400">
              M.Sc. Thesis · Click any pillar to open interactive lab
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
              {thesisMeta.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>Supervisors: {thesisMeta.supervisors.join(' & ')}</span>
              <span>·</span>
              <span>Advisor: {thesisMeta.advisor}</span>
              <span>·</span>
              <span>{thesisMeta.date}</span>
            </div>
          </div>

          <button
            onClick={() => setShowScope(!showScope)}
            className="self-start sm:self-end inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0b0b0f] text-zinc-800 dark:text-zinc-200 hover:border-emerald-500/60 transition shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{showScope ? 'Hide Scope & Attribution' : 'Scope & Attribution (Table 1-1)'}</span>
          </button>
        </div>

        {/* Scientific Scope & Rigor Drawer */}
        {showScope && (
          <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-[#0b0b0f] p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-400" />
                  Thesis Study Design &amp; Table 1-1 Boundary
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {thesisMeta.summary}
                </p>
                {thesisMeta.persianTitle && (
                  <p dir="rtl" lang="fa" className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                    {thesisMeta.persianTitle}
                  </p>
                )}
              </div>
              <button onClick={() => setShowScope(false)} aria-label="Close scope table" className="text-zinc-400 hover:text-zinc-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 font-mono uppercase">
                    <th className="py-2 pr-4">Domain</th>
                    <th className="py-2 pr-4">Pre-Existing Lab / Team Art</th>
                    <th className="py-2">Original Thesis Contribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
                  {thesisMeta.scopeTable.map((row) => (
                    <tr key={row.domain}>
                      <td className="py-2.5 pr-4 font-semibold text-zinc-800 dark:text-zinc-100 whitespace-nowrap">
                        {row.domain}
                      </td>
                      <td className="py-2.5 pr-4 text-zinc-500 dark:text-zinc-400">{row.existing}</td>
                      <td className="py-2.5 text-emerald-700 dark:text-emerald-300 font-medium">{row.contribution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Minimalist 4-Row CV Ledger (Click row for full summary, photo & Interactive Lab) */}
        <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/90 dark:bg-[#09090c]/95 divide-y divide-zinc-200 dark:divide-white/[0.07] overflow-hidden">
          {thesisMeta.pillars.map((pillar) => {
            const isHighlighted =
              activeSkill &&
              pillar.skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
            const isDimmed = Boolean(activeSkill) && !isHighlighted;

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setOpenPillarId(pillar.id)}
                className={`w-full text-left px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition hover:bg-zinc-50 dark:hover:bg-white/[0.03] group ${
                  isHighlighted ? 'bg-sky-500/[0.07]' : isDimmed ? 'opacity-45' : ''
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="flex items-center gap-2 shrink-0 mt-1 sm:mt-0">
                    <span className={`w-2 h-2 rounded-full ${DOT_STYLES[pillar.accent]}`} />
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                        {pillar.title}
                      </span>
                      {isHighlighted && (
                        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500 text-zinc-950">
                          {activeSkill}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {pillar.subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-7 sm:pl-0">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300">
                    {pillar.headlineMetric}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 transition">
                    <Sliders className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Lab</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lab Modal (Houses Full Details + Thesis Photo + Sandbox) */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPillarId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#08080a] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0d0d11] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                  M.Sc. Thesis Contribution {activePillar.number} / 04 · Interactive Sandbox
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-zinc-900 dark:text-white truncate">
                  {activePillar.title}
                </h3>
              </div>

              <div className="hidden lg:flex items-center gap-1.5">
                {thesisMeta.pillars.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setOpenPillarId(p.id)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs transition ${
                      p.id === openPillarId
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-bold'
                        : 'bg-zinc-200 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-white/10 hover:text-white'
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setOpenPillarId(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
              {/* Overview & Figure moved cleanly INSIDE the modal */}
              <div className="grid md:grid-cols-12 gap-4 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0c0c10] p-4 items-center">
                <div className="md:col-span-4 rounded-lg overflow-hidden border border-zinc-200 dark:border-white/10 bg-black">
                  <img
                    src={assetUrl(activePillar.image)}
                    alt={activePillar.title}
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 font-semibold">
                      {activePillar.headlineMetric}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{activePillar.subtitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {activePillar.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activePillar.skills.map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {renderLab(activePillar.id)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
