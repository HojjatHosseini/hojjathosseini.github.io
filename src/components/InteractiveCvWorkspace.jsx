import React, { useState, useMemo, useEffect } from 'react';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Award,
  Wrench,
  Sliders,
  ShieldCheck,
  Code2,
  ExternalLink,
  Copy,
  Check,
  X,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Cpu,
  Layers,
  Globe,
  Compass,
  Info,
} from 'lucide-react';
import {
  profile,
  heroStats,
  thesisMeta,
  bscThesisMeta,
  publications,
  projects,
  timeline,
  skillGroups,
} from '../data/portfolioData';
import { assetUrl } from '../utils/asset';
import ProjectBlueprintSvg from './ProjectBlueprintSvg';
import ThesisPillar1Lab from './interactives/ThesisPillar1Lab';
import ThesisPillar2Lab from './interactives/ThesisPillar2Lab';
import ThesisPillar3Lab from './interactives/ThesisPillar3Lab';
import ThesisPillar4Lab from './interactives/ThesisPillar4Lab';
import SodfnnPaperLab from './interactives/SodfnnPaperLab';
import EmulatorPaperLab from './interactives/EmulatorPaperLab';
import IcromPaperLab from './interactives/IcromPaperLab';

function shortYear(period = '') {
  const m = String(period).match(/\d{4}/g);
  if (!m) return period;
  if (m.length === 1) return period.includes('Present') ? `${m[0]}–Now` : m[0];
  return `${m[0]}–${m[m.length - 1].slice(2)}`;
}

function TimelineRailCard({ title, icon: Icon, accentClass, items, selectedKey, onSelect, activeSkill }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-3.5 shadow-subtle">
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-line">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${accentClass}`} />
          <Icon className="w-3.5 h-3.5 text-muted shrink-0" />
          <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink font-semibold truncate">
            {title}
          </h3>
        </div>
        <span className="text-[10px] font-mono text-muted shrink-0">{items.length}</span>
      </div>

      <div className="relative pl-3 space-y-1.5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-line">
        {items.map((item) => {
          const isSelected = selectedKey === item.key;
          const skillMatch = !activeSkill || (item.skills && item.skills.includes(activeSkill));
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect(isSelected ? null : item)}
              className={`relative w-full text-left pl-3 pr-2 py-2 rounded-lg border transition group ${
                isSelected
                  ? 'border-accent bg-accent/10 shadow-sm'
                  : 'border-transparent hover:border-line hover:bg-subtle/70'
              } ${!skillMatch ? 'opacity-40' : ''}`}
            >
              {/* Colored timeline dot */}
              <span
                className={`absolute -left-[11px] top-3 w-2.5 h-2.5 rounded-full border-2 border-surface transition-transform ${
                  item.dotClass || accentClass
                } ${isSelected ? 'scale-125 ring-2 ring-accent/40' : 'group-hover:scale-110'}`}
              />

              <div className="flex items-center justify-between gap-1.5 mb-0.5">
                <span className="text-[10px] font-mono font-medium text-accent">
                  {item.yearLabel}
                </span>
                {item.badge && (
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-subtle border border-line text-muted truncate max-w-[96px]">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="text-xs font-medium text-ink leading-snug line-clamp-2 group-hover:text-accent transition-colors">
                {item.title}
              </div>

              {item.subtitle && (
                <div className="text-[11px] text-muted truncate mt-0.5">{item.subtitle}</div>
              )}

              {/* Optional nested sub-nodes (e.g., 4 Thesis Pillars under M.Sc.) */}
              {item.subItems && item.subItems.length > 0 && (
                <div className="mt-2 pt-2 border-t border-line/70 space-y-1">
                  {item.subItems.map((sub) => {
                    const subSelected = selectedKey === sub.key;
                    return (
                      <div
                        key={sub.key}
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelect(subSelected ? null : sub);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            onSelect(subSelected ? null : sub);
                          }
                        }}
                        className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded text-[11px] border transition ${
                          subSelected
                            ? 'border-accent bg-accent/15 text-ink font-medium'
                            : 'border-line/70 bg-bg/60 text-muted hover:text-ink hover:border-accent/50'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <span className="font-mono text-[10px] text-accent shrink-0">
                            P{sub.number}
                          </span>
                          <span className="truncate">{sub.shortTitle}</span>
                        </span>
                        <Sliders className="w-2.5 h-2.5 text-accent shrink-0 opacity-75" />
                      </div>
                    );
                  })}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SelectedDetailPanel({
  selected,
  onClose,
  onSelectByKey,
  onOpenFullView,
  copiedId,
  onCopyBibtex,
}) {
  if (!selected) return null;

  return (
    <section
      aria-label="Selected item details"
      className="rounded-xl border-2 border-accent/50 bg-surface p-5 sm:p-6 shadow-card space-y-5"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${selected.dotClass || 'bg-accent'}`} />
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-accent font-semibold">
            {selected.categoryLabel}
          </span>
          <span className="text-muted">·</span>
          <span className="text-xs font-mono text-muted">{selected.yearLabel}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-subtle text-ink hover:border-accent/60 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-accent" />
          <span>Back to Overview</span>
        </button>
      </div>

      {/* B.Sc. Thesis Overview */}
      {selected.kind === 'bsc-thesis' && (
        <div className="space-y-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
              {bscThesisMeta.title}
            </h2>
            <p className="text-xs text-muted mt-1">
              {bscThesisMeta.degree} · {bscThesisMeta.institution} · {bscThesisMeta.date} · GPA {bscThesisMeta.gpa}
            </p>
            <p className="text-xs text-muted mt-0.5">
              Co-author: {bscThesisMeta.coAuthor} · Supervisor: {bscThesisMeta.supervisor}
            </p>
          </div>

          <p className="text-sm text-ink/90 leading-relaxed">{bscThesisMeta.summary}</p>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-serif text-base font-semibold text-ink">13.6 s</div>
              <div className="text-[11px] text-muted">30 cm @ 12V (4.56× faster)</div>
            </div>
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-serif text-base font-semibold text-ink">47 / 60</div>
              <div className="text-[11px] text-muted">4-Start Worm Top Score</div>
            </div>
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-serif text-base font-semibold text-ink">48.5 × 21 mm</div>
              <div className="text-[11px] text-muted">Vertical & 90° Bends</div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenFullView}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Open Full B.Sc. Thesis Benchmarks & Design Matrix</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* M.Sc. Thesis Overview */}
      {selected.kind === 'msc-thesis' && (
        <div className="space-y-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
              {thesisMeta.title}
            </h2>
            <p className="text-xs text-muted mt-1">
              {thesisMeta.degree} · {thesisMeta.institution} · {thesisMeta.date}
            </p>
            <p className="text-xs text-muted mt-0.5">
              Supervisors: {thesisMeta.supervisors} · Advisor: {thesisMeta.advisor}
            </p>
          </div>

          <p className="text-sm text-ink/90 leading-relaxed">{thesisMeta.summary}</p>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {thesisMeta.pillars.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectByKey(p.id)}
                className="text-left p-3.5 rounded-lg border border-line bg-bg hover:border-accent/60 transition group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-accent">
                    Pillar {p.number} · {p.headlineMetric}
                  </span>
                  <Sliders className="w-3.5 h-3.5 text-muted group-hover:text-accent transition" />
                </div>
                <div className="text-sm font-medium text-ink mt-1">{p.shortTitle}</div>
                <div className="text-xs text-muted mt-0.5 line-clamp-2">{p.subtitle}</div>
              </button>
            ))}
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenFullView}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Open Full Thesis Scope & Table 1-1</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Individual Thesis Pillar + Live Interactive Lab */}
      {selected.kind === 'pillar' && (() => {
        const p = selected.data;
        return (
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent mb-1">
                <span>Chapter Pillar {p.number}</span>
                <span>·</span>
                <span>{p.headlineMetric}</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                {p.title}
              </h2>
              <p className="text-xs text-muted mt-1">{p.subtitle}</p>
            </div>

            <p className="text-sm text-ink/90 leading-relaxed">{p.summary}</p>

            {p.image && (
              <div className="rounded-lg border border-line bg-bg p-3">
                <img
                  src={assetUrl(p.image)}
                  alt={p.shortTitle}
                  className="w-full max-h-60 object-contain mx-auto rounded"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {p.skills.map((s) => (
                <span
                  key={s}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-subtle border border-line text-muted"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Launch Full-Width Dedicated Workbench */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/10 p-3.5">
              <div className="min-w-0">
                <div className="text-xs font-medium text-ink">
                  Interactive Thesis Workbench Available
                </div>
                <div className="text-[11px] text-muted">
                  Opens in a dedicated full-width view for charts, XAI radars & parameter controls.
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenFullView}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition shrink-0"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Open Full Workbench</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })()}

      {/* Ph.D. Target */}
      {selected.kind === 'phd-goal' && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
            Ph.D. Track — Neural-Muscular Interfaces & Explainable Prosthetic Control
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Preparing for doctoral research building directly on my M.Sc. thesis at FUMCARE Lab:
            co-designing lightweight wearable mechanics, transparent neuro-fuzzy/XAI models
            (SOMFNN), and safety-gated real-time actuation for upper-limb prostheses and
            human-robot wearable interfaces.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-mono text-accent mb-1">Core Focus</div>
              <div className="text-muted">Explainable AI (XAI) for Multimodal Biosignals (KMG + sEMG + IMU)</div>
            </div>
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-mono text-accent mb-1">Safety</div>
              <div className="text-muted">Dual-Gate Closed-Loop Execution & Cross-Session Generalization</div>
            </div>
            <div className="p-3 rounded-lg border border-line bg-bg">
              <div className="font-mono text-accent mb-1">Target Start</div>
              <div className="text-muted">2026–2027 Academic Intake · Open to Research Collaborations</div>
            </div>
          </div>
        </div>
      )}

      {/* Publication Detail + Embedded Interactive Demo */}
      {selected.kind === 'publication' && (() => {
        const pub = selected.data;
        return (
          <div className="space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                  {pub.authorRole}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-subtle border border-line text-muted">
                  {pub.type} · {pub.status}
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                {pub.title}
              </h2>
              <p className="text-xs text-muted mt-1.5">{pub.authors}</p>
              <p className="text-xs font-mono text-ink/80 mt-0.5">{pub.venue} ({pub.year})</p>
            </div>

            <div className="p-3.5 rounded-lg border border-line bg-bg space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-accent">
                Verified Role & Credit
              </div>
              <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">{pub.myContribution}</p>
            </div>

            {pub.highlights && pub.highlights.length > 0 && (
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink/85 list-disc pl-5">
                {pub.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {pub.codeUrl && (
                <a
                  href={pub.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub Code</span>
                </a>
              )}
              {pub.paperUrl && (
                <a
                  href={pub.paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-subtle text-ink hover:border-accent/60 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-accent" />
                  <span>{pub.doi ? `DOI: ${pub.doi}` : 'Read Paper'}</span>
                </a>
              )}
              {pub.bibtex && (
                <button
                  type="button"
                  onClick={() => onCopyBibtex(pub.id, pub.bibtex)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-subtle text-ink hover:border-accent/60 transition"
                >
                  {copiedId === pub.id ? (
                    <Check className="w-3.5 h-3.5 text-accent" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted" />
                  )}
                  <span>{copiedId === pub.id ? 'BibTeX Copied' : 'Copy BibTeX'}</span>
                </button>
              )}
            </div>

            {pub.hasInteractive && (
              <div className="pt-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/10 p-3.5">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-ink">
                    Interactive Paper Explorer Available
                  </div>
                  <div className="text-[11px] text-muted">
                    Launch full-width simulation & data explorer in a dedicated view.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenFullView}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition shrink-0"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Open Full Explorer</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* Experience / Education / Award Timeline Detail */}
      {selected.kind === 'timeline' && (() => {
        const item = selected.data;
        return (
          <div className="space-y-4">
            <div>
              <div className="text-[11px] font-mono text-accent uppercase tracking-wider mb-1">
                {item.type} · {item.period}
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                {item.title}
              </h2>
              <p className="text-xs text-muted mt-1">
                {item.org} · {item.location}
              </p>
            </div>

            <p className="text-sm text-ink/90 leading-relaxed">{item.details || item.description}</p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink/85 list-disc pl-5">
                {item.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}

            {item.type === 'Education' && item.title.includes('M.Sc.') && (
              <button
                type="button"
                onClick={() => onSelectByKey('msc-thesis')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Open M.Sc. Thesis Pillars & Interactive Labs</span>
              </button>
            )}
          </div>
        );
      })()}

      {/* Engineering Project Detail */}
      {selected.kind === 'project' && (() => {
        const proj = selected.data;
        const images = proj.images || [];
        return (
          <div className="space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                  {proj.roleBadge}
                </span>
                <span className="text-xs font-mono text-muted">{proj.period}</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                {proj.title}
              </h2>
              <p className="text-xs text-muted mt-0.5">{proj.category}</p>
            </div>

            {proj.skills && (
              <div className="flex flex-wrap gap-1.5">
                {proj.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-subtle border border-line text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenFullView}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-accent/50 bg-accent/10 text-accent hover:bg-accent hover:text-white dark:hover:text-[#14171a] transition"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Open Full Visuals & Engineering Specs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })()}
    </section>
  );
}

function FullPageDetailView({ selected, onClose, onSelectByKey, copiedId, onCopyBibtex }) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [selected?.key]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!selected) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selected.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg"
    >
      {/* Dedicated Top Bar */}
      <div className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-line bg-surface text-ink hover:border-accent/60 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-accent" />
            <span>Back to Timeline CV</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-muted truncate">
            <span className={`w-2 h-2 rounded-full ${selected.dotClass || 'bg-accent'}`} />
            <span className="text-accent uppercase">{selected.categoryLabel}</span>
            <span>·</span>
            <span className="truncate max-w-md text-ink">{selected.title}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full view"
            className="p-1.5 rounded-lg border border-line bg-surface text-muted hover:text-ink transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Wide Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {selected.kind === 'bsc-thesis' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
              <div className="text-xs font-mono text-accent uppercase tracking-wider">
                {bscThesisMeta.degree} · {bscThesisMeta.institution} · {bscThesisMeta.date}
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                {bscThesisMeta.title}
              </h1>
              <p className="text-xs text-muted">
                Co-authored with {bscThesisMeta.coAuthor} · Supervised by {bscThesisMeta.supervisor} · GPA {bscThesisMeta.gpa}
              </p>
              <p className="text-sm text-ink/90 leading-relaxed max-w-4xl">{bscThesisMeta.summary}</p>
            </div>

            {/* 30 cm Speed Benchmark */}
            <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                Experimental Speed Benchmark (12V · 30 cm × Ø3.5 cm Pipe)
              </div>
              <div className="space-y-3">
                {bscThesisMeta.speedBenchmarks.map((b) => {
                  const pct = Math.max(12, Math.round((b.timeSec / 62.0) * 100));
                  return (
                    <div key={b.label} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className={`font-medium ${b.winner ? 'text-accent' : 'text-ink'}`}>
                          {b.label}
                        </span>
                        <span className="font-mono text-ink">{b.display}</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-bg border border-line overflow-hidden">
                        <div
                          className={`h-full rounded-full ${b.winner ? 'bg-accent' : 'bg-muted/50'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-muted">{b.note}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 5-Concept Engineering Decision Matrix */}
            <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                Chapter 2 · 5-Concept Engineering Decision Matrix (Max 60)
              </div>
              <div className="overflow-x-auto rounded-lg border border-line bg-bg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-line text-[11px] font-mono uppercase text-muted">
                      <th className="py-2.5 px-3">Prototype Concept</th>
                      <th className="py-2.5 px-2 text-center">Cost</th>
                      <th className="py-2.5 px-2 text-center">Simplicity</th>
                      <th className="py-2.5 px-2 text-center">Speed</th>
                      <th className="py-2.5 px-2 text-center">Maneuver</th>
                      <th className="py-2.5 px-2 text-center">Efficiency</th>
                      <th className="py-2.5 px-2 text-center">Conditions</th>
                      <th className="py-2.5 px-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {bscThesisMeta.designMatrix.map((row) => (
                      <tr key={row.name} className={row.winner ? 'bg-accent/10 font-medium' : ''}>
                        <td className="py-2.5 px-3 text-ink">{row.name}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.cost}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.simplicity}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.speed}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.maneuver}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.efficiency}</td>
                        <td className="py-2.5 px-2 text-center text-muted">{row.conditions}</td>
                        <td className={`py-2.5 px-3 text-right font-mono ${row.winner ? 'text-accent font-semibold' : 'text-ink'}`}>
                          {row.total}/60
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Schematic + Appendix Video Links */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-xl border border-line bg-surface p-4">
                <ProjectBlueprintSvg type="pipe-crawler" />
              </div>
              <div className="rounded-xl border border-line bg-surface p-5 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-accent">
                  Thesis Appendix Videos
                </div>
                <div className="space-y-2">
                  {bscThesisMeta.videos.map((v) => (
                    <a
                      key={v.url}
                      href={v.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-lg border border-line bg-bg text-xs text-ink hover:border-accent transition"
                    >
                      <span>{v.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-accent shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {selected.kind === 'msc-thesis' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
              <div className="text-xs font-mono text-accent uppercase tracking-wider">
                {thesisMeta.degree} · {thesisMeta.institution} · {thesisMeta.date}
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                {thesisMeta.title}
              </h1>
              <p className="text-xs text-muted">
                Supervisors: {thesisMeta.supervisors} · Advisor: {thesisMeta.advisor}
              </p>
              <p className="text-sm text-ink/90 leading-relaxed max-w-4xl">{thesisMeta.summary}</p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent">
                <ShieldCheck className="w-4 h-4" />
                <span>Table 1-1 · Verified Thesis Scope & Lab Attribution</span>
              </div>
              <div className="overflow-x-auto rounded-lg border border-line bg-bg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-line text-[11px] font-mono uppercase text-muted">
                      <th className="py-2.5 px-4">Subsystem</th>
                      <th className="py-2.5 px-4">Thesis Scope (My Work)</th>
                      <th className="py-2.5 px-4">External / Lab Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {thesisMeta.scopeTable.map((row) => (
                      <tr key={row.subsystem}>
                        <td className="py-3 px-4 font-medium text-ink">{row.subsystem}</td>
                        <td className="py-3 px-4 text-ink/85">{row.inScope}</td>
                        <td className="py-3 px-4 text-muted">{row.externalCredit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {thesisMeta.pillars.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectByKey(p.id)}
                  className="text-left p-4 rounded-xl border border-line bg-surface hover:border-accent transition"
                >
                  <div className="text-[11px] font-mono text-accent">
                    Pillar {p.number} · {p.headlineMetric}
                  </div>
                  <div className="text-sm font-medium text-ink mt-1">{p.shortTitle}</div>
                  <div className="text-xs text-muted mt-1">{p.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {selected.kind === 'pillar' && (() => {
          const p = selected.data;
          return (
            <div className="space-y-6">
              <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
                <div className="text-xs font-mono text-accent">
                  Chapter Pillar {p.number} · {p.headlineMetric}
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">{p.title}</h1>
                <p className="text-sm text-muted">{p.subtitle}</p>
                <p className="text-sm text-ink/90 leading-relaxed max-w-4xl">{p.summary}</p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-4 sm:p-6">
                {p.id === 'pillar-1' && <ThesisPillar1Lab />}
                {p.id === 'pillar-2' && <ThesisPillar2Lab />}
                {p.id === 'pillar-3' && <ThesisPillar3Lab />}
                {p.id === 'pillar-4' && <ThesisPillar4Lab />}
              </div>
            </div>
          );
        })()}

        {selected.kind === 'publication' && (() => {
          const pub = selected.data;
          return (
            <div className="space-y-6">
              <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                    {pub.authorRole}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-subtle border border-line text-muted">
                    {pub.type} · {pub.status} · {pub.year}
                  </span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">{pub.title}</h1>
                <p className="text-sm text-muted">{pub.authors}</p>
                <p className="text-xs font-mono text-ink/80">{pub.venue}</p>
                <div className="p-4 rounded-lg border border-line bg-bg text-sm text-ink/90">
                  <span className="font-mono text-xs text-accent uppercase mr-2">Role & Credit:</span>
                  {pub.myContribution}
                </div>
                <div className="flex flex-wrap gap-2">
                  {pub.codeUrl && (
                    <a
                      href={pub.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-accent text-white dark:text-[#14171a]"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>GitHub Code</span>
                    </a>
                  )}
                  {pub.paperUrl && (
                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-subtle text-ink"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-accent" />
                      <span>{pub.doi ? `DOI: ${pub.doi}` : 'Read Paper'}</span>
                    </a>
                  )}
                  {pub.bibtex && (
                    <button
                      type="button"
                      onClick={() => onCopyBibtex(pub.id, pub.bibtex)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-line bg-subtle text-ink"
                    >
                      {copiedId === pub.id ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === pub.id ? 'BibTeX Copied' : 'Copy BibTeX'}</span>
                    </button>
                  )}
                </div>
              </div>

              {pub.hasInteractive && (
                <div className="rounded-xl border border-line bg-surface p-4 sm:p-6">
                  {pub.interactiveKey === 'sodfnn' && <SodfnnPaperLab />}
                  {pub.interactiveKey === 'emulator' && <EmulatorPaperLab />}
                  {pub.interactiveKey === 'icrom' && <IcromPaperLab />}
                </div>
              )}
            </div>
          );
        })()}

        {selected.kind === 'project' && (() => {
          const proj = selected.data;
          const images = proj.images || [];
          return (
            <div className="space-y-6">
              <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                    {proj.roleBadge}
                  </span>
                  <span className="text-xs font-mono text-muted">{proj.period} · {proj.category}</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">{proj.title}</h1>
                <p className="text-sm text-ink/90 leading-relaxed max-w-4xl">{proj.summary}</p>
                {proj.ownershipNote && (
                  <div className="p-4 rounded-lg border border-line bg-bg text-xs sm:text-sm text-muted">
                    <span className="font-mono text-clay uppercase mr-2">Attribution:</span>
                    {proj.ownershipNote}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-line bg-surface p-4 sm:p-6">
                {images.length > 0 ? (
                  <div className="space-y-3">
                    <img
                      src={assetUrl(images[imgIdx]?.src || images[0].src)}
                      alt={images[imgIdx]?.caption || proj.title}
                      className="w-full max-h-[520px] object-contain mx-auto rounded-lg bg-bg"
                    />
                    {images.length > 1 && (
                      <div className="flex items-center justify-between text-xs pt-2">
                        <span className="text-muted">{images[imgIdx]?.caption}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setImgIdx((imgIdx - 1 + images.length) % images.length)}
                            className="px-2.5 py-1 rounded border border-line bg-bg text-ink hover:border-accent"
                          >
                            Prev
                          </button>
                          <span className="font-mono text-muted">{imgIdx + 1}/{images.length}</span>
                          <button
                            type="button"
                            onClick={() => setImgIdx((imgIdx + 1) % images.length)}
                            className="px-2.5 py-1 rounded border border-line bg-bg text-ink hover:border-accent"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <ProjectBlueprintSvg type={proj.blueprintType} />
                )}
              </div>

              {proj.specs && proj.specs.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {proj.specs.map((spec, idx) => (
                    <div key={idx} className="p-3.5 rounded-lg border border-line bg-surface text-xs text-ink/90">
                      {spec}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

export default function InteractiveCvWorkspace({
  activeSkill,
  setActiveSkill,
  selectedKey,
  setSelectedKey,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBibId, setCopiedBibId] = useState(null);
  const [mobileRail, setMobileRail] = useState('academic'); // 'academic' | 'works'
  const [fullViewOpen, setFullViewOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('full') === '1';
    }
    return false;
  });

  useEffect(() => {
    if (!selectedKey) setFullViewOpen(false);
  }, [selectedKey]);

  // Build unified item registry keyed by unique `key`
  const { leftAcademicItems, leftExperienceItems, rightPublicationItems, rightProjectItems, registry } =
    useMemo(() => {
      const bsc = timeline.find((t) => t.title.includes('B.Sc.'));
      const msc = timeline.find((t) => t.title.includes('M.Sc.'));

      const pillarSubItems = thesisMeta.pillars.map((p) => ({
        key: p.id,
        kind: 'pillar',
        categoryLabel: 'M.Sc. Thesis Pillar',
        yearLabel: `Pillar ${p.number}`,
        number: p.number,
        shortTitle: p.shortTitle,
        title: p.title,
        subtitle: p.headlineMetric,
        dotClass: 'bg-accent',
        skills: p.skills,
        data: p,
      }));

      const academic = [
        bsc && {
          key: 'bsc-degree',
          kind: 'bsc-thesis',
          categoryLabel: 'Academic Path · B.Sc. Thesis',
          yearLabel: shortYear(bsc.period),
          title: 'B.Sc. Mechanical Engineering',
          subtitle: 'Hakim Sabzevari Univ. · Crawling Robots Thesis',
          badge: '3.58 / 4.00',
          dotClass: 'bg-accent',
          data: bsc,
        },
        {
          key: 'msc-thesis',
          kind: 'msc-thesis',
          categoryLabel: 'Academic Path · M.Sc. Thesis',
          yearLabel: shortYear(msc?.period || '2022–2026'),
          title: 'M.Sc. Mechatronics Engineering',
          subtitle: 'Ferdowsi Univ. of Mashhad · 4 Thesis Pillars',
          badge: 'Thesis',
          dotClass: 'bg-accent',
          skills: thesisMeta.pillars.flatMap((p) => p.skills),
          subItems: pillarSubItems,
          data: msc,
        },
        {
          key: 'phd-goal',
          kind: 'phd-goal',
          categoryLabel: 'Academic Path · Ph.D.',
          yearLabel: '2026+',
          title: 'Ph.D. Track (Target)',
          subtitle: 'Wearable Neural-Muscular AI & Prosthetics',
          badge: 'Next Step',
          dotClass: 'bg-clay',
        },
      ].filter(Boolean);

      const expAndAwards = timeline
        .filter((t) => t.type !== 'Education')
        .map((t, idx) => ({
          key: `tl-${idx}`,
          kind: 'timeline',
          categoryLabel: t.type,
          yearLabel: shortYear(t.period),
          title: t.title,
          subtitle: t.org,
          badge: t.type === 'Award' ? '1st Place' : t.type,
          dotClass: t.type === 'Award' ? 'bg-clay' : 'bg-emerald-500',
          data: t,
        }));

      const pubs = publications.map((pub) => ({
        key: pub.id,
        kind: 'publication',
        categoryLabel: 'Publication / Manuscript',
        yearLabel: String(pub.year),
        title: pub.title,
        subtitle: pub.venue,
        badge: pub.authorRole,
        dotClass: pub.authorRole.includes('1st') ? 'bg-accent' : 'bg-clay',
        skills: pub.skills,
        data: pub,
      }));

      const projs = projects.map((proj) => ({
        key: proj.id,
        kind: 'project',
        categoryLabel: 'Engineering & Hardware',
        yearLabel: shortYear(proj.period),
        title: proj.title,
        subtitle: proj.category,
        badge: proj.roleBadge,
        dotClass: 'bg-sky-500',
        skills: proj.skills,
        data: proj,
      }));

      const map = {};
      [...academic, ...pillarSubItems, ...expAndAwards, ...pubs, ...projs].forEach((entry) => {
        map[entry.key] = entry;
      });

      return {
        leftAcademicItems: academic,
        leftExperienceItems: expAndAwards,
        rightPublicationItems: pubs,
        rightProjectItems: projs,
        registry: map,
      };
    }, []);

  const selected = selectedKey ? registry[selectedKey] || null : null;

  const filteredProjects = useMemo(() => {
    if (!activeSkill) return projects;
    return projects.filter((p) => p.skills.includes(activeSkill));
  }, [activeSkill]);

  const handleSelectItem = (itemOrNull) => {
    if (!itemOrNull) {
      setSelectedKey(null);
      return;
    }
    setSelectedKey(itemOrNull.key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleCopyBibtex = (id, bib) => {
    navigator.clipboard?.writeText(bib);
    setCopiedBibId(id);
    setTimeout(() => setCopiedBibId(null), 1800);
  };

  const socialLinks = [
    { label: 'GitHub', href: profile.links.github, icon: Github },
    { label: 'Scholar', href: profile.links.scholar, icon: GraduationCap },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ].filter((l) => Boolean(l.href));

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Subtle 3-Column Hint Strip on Desktop */}
      <div className="hidden lg:flex items-center justify-between text-[11px] font-mono text-muted mb-4 px-1">
        <span>← Academic Path & Experience Timelines (click any node)</span>
        <span>
          {selected
            ? `Viewing: ${selected.title}`
            : 'Center CV Overview · Select any timeline node on left or right to focus'}
        </span>
        <span>Publications & Engineering Builds →</span>
      </div>

      {/* Main 3-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDEBAR: Academic Path + Honors & Experience (Desktop Sticky) */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-20 space-y-5">
          <TimelineRailCard
            title="Academic Path"
            icon={GraduationCap}
            accentClass="bg-accent"
            items={leftAcademicItems}
            selectedKey={selectedKey}
            onSelect={handleSelectItem}
            activeSkill={activeSkill}
          />
          <TimelineRailCard
            title="Honors & Experience"
            icon={Award}
            accentClass="bg-clay"
            items={leftExperienceItems}
            selectedKey={selectedKey}
            onSelect={handleSelectItem}
            activeSkill={activeSkill}
          />
        </aside>

        {/* CENTER COLUMN: Selected Detail (if any) + Default CV Overview / Shifted Lower Sections */}
        <div className="lg:col-span-6 space-y-6 min-w-0">
          {/* 1. SELECTED ITEM DETAIL VIEW (moves to top of center when any node is clicked) */}
          {selected && (
            <SelectedDetailPanel
              selected={selected}
              onClose={() => {
                setFullViewOpen(false);
                setSelectedKey(null);
              }}
              onSelectByKey={(key) => setSelectedKey(key)}
              onOpenFullView={() => setFullViewOpen(true)}
              copiedId={copiedBibId}
              onCopyBibtex={handleCopyBibtex}
            />
          )}

          {/* 2. HERO / CV HEADER (Compact banner when selected, full calm hero when idle) */}
          <section
            id="overview"
            className="rounded-xl border border-line bg-surface p-5 sm:p-6 shadow-subtle space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex items-start gap-1.5 text-[11px] font-mono text-muted leading-snug">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>
                    {profile.university} · FUMCARE Lab · {profile.location}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.12]">
                  {profile.name}
                </h1>

                <p className="text-sm font-medium text-accent">{profile.role}</p>

                <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-xl">
                  {profile.tagline}
                </p>
              </div>

              {!selected && (
                <div className="sm:w-44 shrink-0 rounded-lg border border-line bg-bg p-1.5">
                  <div className="grid grid-cols-3 gap-1">
                    <img
                      src={assetUrl('images/emk-socket-photos.jpg')}
                      alt="EMK Socket"
                      className="w-full h-16 object-cover rounded"
                    />
                    <img
                      src={assetUrl('images/myoarmband-build.jpg')}
                      alt="MyoArmband"
                      className="w-full h-16 object-cover rounded"
                    />
                    <img
                      src={assetUrl('images/fum-hand-v3.jpg')}
                      alt="FUM Hand v3"
                      className="w-full h-16 object-cover rounded"
                    />
                  </div>
                  <div className="mt-1.5 px-1 flex items-center justify-between text-[10px] font-mono text-muted">
                    <span>EMK + FUM Hand</span>
                    <span className="text-accent">0.21 ms</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action & Link Row */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={assetUrl(profile.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-line bg-bg text-ink hover:border-accent/50 transition"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-muted" />
                )}
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-line bg-bg text-[11px] text-muted hover:text-ink hover:border-accent/50 transition"
                    >
                      <Icon className="w-3 h-3" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* 4 Key Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-line">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-lg bg-bg border border-line px-3 py-2">
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-serif text-base sm:text-lg font-semibold text-ink">
                      {stat.value}
                    </span>
                    <span className="text-[9px] font-mono text-accent">{stat.tag}</span>
                  </div>
                  <div className="text-[11px] text-muted truncate">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* MOBILE / TABLET TIMELINE DRAWER (visible below lg) */}
          <section className="lg:hidden space-y-3">
            <div className="inline-flex p-1 rounded-lg border border-line bg-surface w-full">
              <button
                type="button"
                onClick={() => setMobileRail('academic')}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium transition ${
                  mobileRail === 'academic' ? 'bg-accent text-white dark:text-[#14171a]' : 'text-muted'
                }`}
              >
                Academic & Awards
              </button>
              <button
                type="button"
                onClick={() => setMobileRail('works')}
                className={`flex-1 py-1.5 rounded-md text-xs font-medium transition ${
                  mobileRail === 'works' ? 'bg-accent text-white dark:text-[#14171a]' : 'text-muted'
                }`}
              >
                Papers & Builds
              </button>
            </div>

            {mobileRail === 'academic' ? (
              <div className="grid sm:grid-cols-2 gap-3">
                <TimelineRailCard
                  title="Academic Path"
                  icon={GraduationCap}
                  accentClass="bg-accent"
                  items={leftAcademicItems}
                  selectedKey={selectedKey}
                  onSelect={handleSelectItem}
                  activeSkill={activeSkill}
                />
                <TimelineRailCard
                  title="Honors & Experience"
                  icon={Award}
                  accentClass="bg-clay"
                  items={leftExperienceItems}
                  selectedKey={selectedKey}
                  onSelect={handleSelectItem}
                  activeSkill={activeSkill}
                />
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                <TimelineRailCard
                  title="Publications"
                  icon={BookOpen}
                  accentClass="bg-accent"
                  items={rightPublicationItems}
                  selectedKey={selectedKey}
                  onSelect={handleSelectItem}
                  activeSkill={activeSkill}
                />
                <TimelineRailCard
                  title="Engineering & Lab"
                  icon={Wrench}
                  accentClass="bg-sky-500"
                  items={rightProjectItems}
                  selectedKey={selectedKey}
                  onSelect={handleSelectItem}
                  activeSkill={activeSkill}
                />
              </div>
            )}
          </section>

          {/* 3. THESIS PILLARS QUICK GRID (moves down naturally when a node is selected) */}
          <section className="rounded-xl border border-line bg-surface p-5 shadow-subtle space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-accent">
                  M.Sc. Thesis Core
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-medium text-ink">
                  4 Interactive Research Pillars
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKey('msc-thesis')}
                className="text-xs font-mono text-accent hover:underline"
              >
                Full Thesis Scope →
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {thesisMeta.pillars.map((p) => {
                const isActive = selectedKey === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectItem(registry[p.id])}
                    className={`text-left p-3.5 rounded-lg border transition ${
                      isActive
                        ? 'border-accent bg-accent/10'
                        : 'border-line bg-bg hover:border-accent/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-accent">
                      <span>Pillar {p.number}</span>
                      <span>{p.headlineMetric}</span>
                    </div>
                    <div className="text-sm font-medium text-ink mt-1">{p.shortTitle}</div>
                    <div className="text-xs text-muted mt-0.5 line-clamp-2">{p.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. SELECTED PROJECTS (shifts below selected detail panel) */}
          <section id="projects" className="rounded-xl border border-line bg-surface p-5 shadow-subtle space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-accent">
                  Hardware & Software Portfolio
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-medium text-ink">
                  Featured Engineering Builds
                </h2>
              </div>
              {activeSkill && (
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="text-[11px] font-mono text-accent hover:underline"
                >
                  Clear filter ({activeSkill})
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {filteredProjects.map((proj) => {
                const isActive = selectedKey === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelectItem(registry[proj.id])}
                    className={`text-left rounded-lg border p-3 transition flex flex-col justify-between ${
                      isActive
                        ? 'border-accent bg-accent/10'
                        : 'border-line bg-bg hover:border-accent/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono text-accent">{proj.roleBadge}</span>
                        <span className="text-[10px] font-mono text-muted">{proj.period}</span>
                      </div>
                      <h3 className="text-sm font-medium text-ink leading-snug">{proj.title}</h3>
                      <p className="text-xs text-muted mt-1 line-clamp-2">{proj.summary}</p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-accent">
                      <span>Inspect Specs & Visual</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. SKILLS & LANGUAGES */}
          <section id="skills" className="rounded-xl border border-line bg-surface p-5 shadow-subtle space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-accent">
                  Technical Stack
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-medium text-ink">
                  Skills & Languages
                </h2>
              </div>
              <span className="text-[11px] text-muted">Click any skill to filter timeline & builds</span>
            </div>

            <div className="space-y-3">
              {skillGroups.map((group) => (
                <div key={group.group} className="p-3 rounded-lg border border-line bg-bg space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-ink">
                    <Cpu className="w-3.5 h-3.5 text-accent" />
                    <span>{group.group}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => {
                      const active = activeSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setActiveSkill(active ? null : skill.name)}
                          className={`text-[11px] font-mono px-2 py-0.5 rounded border transition ${
                            active
                              ? 'bg-accent text-white dark:text-[#14171a] border-accent'
                              : 'bg-surface border-line text-muted hover:text-ink hover:border-accent/50'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line text-xs text-muted">
              <Globe className="w-3.5 h-3.5 text-accent" />
              {profile.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="px-2 py-0.5 rounded bg-bg border border-line font-mono text-[11px]"
                >
                  {lang.name}: {lang.level}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT SIDEBAR: Publications + Projects & Lab Builds (Desktop Sticky) */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-20 space-y-5">
          <TimelineRailCard
            title="Publications"
            icon={BookOpen}
            accentClass="bg-accent"
            items={rightPublicationItems}
            selectedKey={selectedKey}
            onSelect={handleSelectItem}
            activeSkill={activeSkill}
          />
          <TimelineRailCard
            title="Engineering & Lab"
            icon={Wrench}
            accentClass="bg-sky-500"
            items={rightProjectItems}
            selectedKey={selectedKey}
            onSelect={handleSelectItem}
            activeSkill={activeSkill}
          />
        </aside>
      </div>

      {/* Dedicated Full-Width Page View for Heavy Labs, Scope Tables & Visuals */}
      {fullViewOpen && selected && (
        <FullPageDetailView
          selected={selected}
          onClose={() => setFullViewOpen(false)}
          onSelectByKey={(key) => setSelectedKey(key)}
          copiedId={copiedBibId}
          onCopyBibtex={handleCopyBibtex}
        />
      )}
    </div>
  );
}
