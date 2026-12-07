import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Award,
  Sliders,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  Copy,
  Check,
  X,
  Compass,
  Info,
} from 'lucide-react';
import { thesisMeta, publications, timeline } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';
import ThesisPillar1Lab from './interactives/ThesisPillar1Lab';
import ThesisPillar2Lab from './interactives/ThesisPillar2Lab';
import ThesisPillar3Lab from './interactives/ThesisPillar3Lab';
import ThesisPillar4Lab from './interactives/ThesisPillar4Lab';
import SodfnnPaperLab from './interactives/SodfnnPaperLab';
import EmulatorPaperLab from './interactives/EmulatorPaperLab';
import IcromPaperLab from './interactives/IcromPaperLab';

export default function DualTimeline({ activeSkill }) {
  const [trackFilter, setTrackFilter] = useState('all'); // 'all' | 'academic' | 'work'
  const [expandedId, setExpandedId] = useState(null);
  const [openPillarId, setOpenPillarId] = useState(null);
  const [openPaper, setOpenPaper] = useState(null);
  const [showScope, setShowScope] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const anyModalOpen = Boolean(openPillarId || openPaper || showScope);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenPillarId(null);
        setOpenPaper(null);
        setShowScope(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  const toggleExpand = (id) => setExpandedId((cur) => (cur === id ? null : id));

  const copyBib = (e, pub) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(pub.bibtex);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const bsc = timeline.find((t) => t.type === 'Education' && t.title.includes('B.Sc.'));
  const msc = timeline.find((t) => t.type === 'Education' && t.title.includes('M.Sc.'));
  const nonAcademicEntries = timeline.filter((t) => t.type !== 'Education');
  const fumcare = nonAcademicEntries.find((t) => t.org.includes('FUMCARE'));
  const award = nonAcademicEntries.find((t) => t.type === 'Award');
  const internships = nonAcademicEntries.filter((t) => t.title.includes('Intern'));

  const activePillar = thesisMeta.pillars.find((p) => p.id === openPillarId);

  const skillMatches = (skills = []) =>
    Boolean(activeSkill) && skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));

  const renderThesisLab = (id) => {
    if (id === 'pillar-1') return <ThesisPillar1Lab />;
    if (id === 'pillar-2') return <ThesisPillar2Lab />;
    if (id === 'pillar-3') return <ThesisPillar3Lab />;
    if (id === 'pillar-4') return <ThesisPillar4Lab />;
    return null;
  };

  const renderPaperLab = (key) => {
    if (key === 'sodfnn') return <SodfnnPaperLab />;
    if (key === 'emulator') return <EmulatorPaperLab />;
    if (key === 'icrom') return <IcromPaperLab />;
    return null;
  };

  const highlightAuthor = (authors) =>
    authors.split(/(Hojjat Hosseini)/g).map((part, i) =>
      part === 'Hojjat Hosseini' ? (
        <strong key={i} className="text-ink font-medium underline decoration-accent/50 underline-offset-2">
          {part}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      )
    );

  const showAcademic = trackFilter === 'all' || trackFilter === 'academic';
  const showWork = trackFilter === 'all' || trackFilter === 'work';

  return (
    <section id="timeline" className="py-16 border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Calm Header & Mobile/Quick Track Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Dual-Track Journey
            </p>
            <h2 className="font-serif text-3xl sm:text-[2rem] font-medium text-ink tracking-tight">
              Academic Path &amp; Research Works
            </h2>
            <p className="text-sm text-muted max-w-xl">
              Left side follows my degree trajectory (B.Sc. → M.Sc. → Ph.D.); right side gathers publications, lab research, honors, and industry internships. Click any item to explore details or open its interactive lab.
            </p>
          </div>

          <div className="inline-flex self-start sm:self-end rounded-lg border border-line bg-surface p-1 text-xs">
            {[
              { id: 'all', label: 'Both Sides' },
              { id: 'academic', label: 'Academic' },
              { id: 'work', label: 'Papers & Work' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTrackFilter(opt.id)}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  trackFilter === opt.id
                    ? 'bg-subtle text-ink shadow-sm'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Sided Timeline Columns */}
        <div
          className={`grid gap-10 lg:gap-12 relative ${
            trackFilter === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
          }`}
        >
          {/* Subtle Center Divider on Desktop */}
          {trackFilter === 'all' && (
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-line -translate-x-1/2"
            />
          )}

          {/* LEFT TRACK: ACADEMIC PATH (B.Sc. -> M.Sc. -> Ph.D.) */}
          {showAcademic && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 pb-2 border-b border-line">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                  Academic Path · B.Sc. → M.Sc. → Ph.D.
                </h3>
              </div>

              <div className="relative pl-6 border-l border-line space-y-6">
                {/* 1. B.Sc. */}
                {bsc && (
                  <div className="relative">
                    <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-bg border-2 border-accent" />
                    <div className="rounded-xl border border-line bg-surface transition hover:border-accent/50">
                      <button
                        type="button"
                        onClick={() => toggleExpand('acad-bsc')}
                        className="w-full text-left p-5 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
                            <span className="text-accent font-medium">B.Sc.</span>
                            <span>·</span>
                            <span>{bsc.period}</span>
                            <span>·</span>
                            <span>GPA 3.58</span>
                          </div>
                          <h4 className="font-serif text-lg font-medium text-ink">
                            Mechanical Engineering
                          </h4>
                          <p className="text-xs text-muted">{bsc.org} · Sabzevar, Iran</p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-muted mt-1 shrink-0 transition-transform ${
                            expandedId === 'acad-bsc' ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>

                      {expandedId === 'acad-bsc' && (
                        <div className="px-5 pb-5 pt-3 border-t border-line text-xs text-muted leading-relaxed space-y-2">
                          <p>{bsc.details}</p>
                          <a
                            href="#projects"
                            className="inline-flex items-center gap-1 font-mono text-accent hover:underline"
                          >
                            View Crawling Robot schematic in Projects <ChevronRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. M.Sc. + Interactive Thesis Labs */}
                {msc && (
                  <div id="thesis" className="relative scroll-mt-20">
                    <span className="absolute -left-[30px] top-4 w-3 h-3 rounded-full bg-accent ring-4 ring-accent/15" />
                    <div className="rounded-xl border border-accent/35 bg-surface shadow-sm">
                      <div className="p-5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
                            <span className="text-accent font-semibold">M.Sc.</span>
                            <span>·</span>
                            <span>{msc.period}</span>
                            <span>·</span>
                            <span>GPA 3.61</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowScope(true)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-line bg-subtle/70 text-[11px] font-mono text-ink hover:border-accent/50 transition"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                            <span>Table 1-1 Scope</span>
                          </button>
                        </div>

                        <div>
                          <h4 className="font-serif text-lg font-medium text-ink">
                            Mechanical Engineering (Applied Design)
                          </h4>
                          <p className="text-xs text-muted mt-0.5">
                            {msc.org} · FUMCARE Lab
                          </p>
                        </div>

                        <p className="text-xs text-muted leading-relaxed">
                          <strong className="text-ink font-medium">Thesis: </strong>
                          {thesisMeta.title}
                        </p>

                        {/* 4 Calm Clickable Thesis Pillars */}
                        <div className="pt-2 space-y-1.5">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                            Interactive Thesis Contributions (Click to open lab)
                          </div>
                          <div className="divide-y divide-line rounded-lg border border-line bg-bg/50 overflow-hidden">
                            {thesisMeta.pillars.map((pillar) => {
                              const match = skillMatches(pillar.skills);
                              const dimmed = Boolean(activeSkill) && !match;
                              return (
                                <button
                                  key={pillar.id}
                                  type="button"
                                  onClick={() => setOpenPillarId(pillar.id)}
                                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition hover:bg-subtle/80 group ${
                                    match ? 'bg-accent/10' : dimmed ? 'opacity-45' : ''
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono text-[11px] text-accent">{pillar.number}</span>
                                      <span className="text-xs font-medium text-ink group-hover:text-accent transition truncate">
                                        {pillar.shortTitle}
                                      </span>
                                    </div>
                                    <div className="font-mono text-[10px] text-muted truncate pl-6">
                                      {pillar.headlineMetric}
                                    </div>
                                  </div>
                                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted group-hover:text-accent shrink-0">
                                    <Sliders className="w-3 h-3" />
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Ph.D. (Next Step) */}
                <div className="relative">
                  <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-bg border-2 border-dashed border-muted" />
                  <div className="rounded-xl border border-dashed border-line bg-surface/60 p-5 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                      <Compass className="w-3.5 h-3.5 text-accent" />
                      <span className="text-accent font-medium">Ph.D. · Next Chapter</span>
                      <span>·</span>
                      <span>2026+</span>
                    </div>
                    <h4 className="font-serif text-lg font-medium text-ink">
                      Seeking Ph.D. Opportunities
                    </h4>
                    <p className="text-xs text-muted leading-relaxed">
                      Interested in doctoral research at the intersection of wearable biomechatronics, neural/myokinetic human-machine interfaces, sensor optimization, and trustworthy Explainable AI.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RIGHT TRACK: RESEARCH, PUBLICATIONS, AWARDS & INTERNSHIPS */}
          {showWork && (
            <div id="publications" className="space-y-6 scroll-mt-20">
              <div className="flex items-center gap-2.5 pb-2 border-b border-line">
                <span className="w-2.5 h-2.5 rounded-full bg-clay" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                  Publications, Research &amp; Applied Work
                </h3>
              </div>

              <div className="relative pl-6 border-l border-line space-y-5">
                {/* Publications Group */}
                <div className="relative">
                  <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-clay" />
                  <div className="rounded-xl border border-line bg-surface overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-line flex items-center justify-between gap-2 bg-subtle/40">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-clay" />
                        <span className="font-medium text-sm text-ink">Publications &amp; Manuscripts</span>
                      </div>
                      <span className="font-mono text-[11px] text-muted">{publications.length} works</span>
                    </div>

                    <div className="divide-y divide-line">
                      {publications.map((pub) => {
                        const isOpen = expandedId === `pub-${pub.id}`;
                        const match = skillMatches(pub.skills);
                        const dimmed = Boolean(activeSkill) && !match;
                        const isFirst = pub.authorRole?.startsWith('1st');

                        return (
                          <div
                            key={pub.id}
                            className={`transition ${match ? 'bg-accent/10' : dimmed ? 'opacity-45' : ''}`}
                          >
                            <div
                              onClick={() => toggleExpand(`pub-${pub.id}`)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  toggleExpand(`pub-${pub.id}`);
                                }
                              }}
                              className="px-4 sm:px-5 py-3.5 cursor-pointer hover:bg-subtle/50 transition space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                                  <span
                                    className={`px-1.5 py-0.5 rounded border ${
                                      isFirst
                                        ? 'border-accent/40 bg-accent/10 text-accent font-semibold'
                                        : 'border-line bg-subtle text-muted'
                                    }`}
                                  >
                                    {pub.authorRole.split('·')[0].trim()}
                                  </span>
                                  <span className="text-muted">{pub.year}</span>
                                  <span className="text-muted">·</span>
                                  <span className="text-muted">{pub.status}</span>
                                </div>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 text-muted shrink-0 transition-transform ${
                                    isOpen ? 'rotate-180 text-accent' : ''
                                  }`}
                                />
                              </div>

                              <h4 className="text-xs sm:text-[13px] font-medium text-ink leading-snug">
                                {pub.title}
                              </h4>

                              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                {pub.hasInteractive && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenPaper(pub);
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-accent/15 text-accent hover:bg-accent/25 transition"
                                  >
                                    <Sliders className="w-3 h-3" />
                                    <span>Interactive Demo</span>
                                  </button>
                                )}
                                {pub.linkedThesisPillar && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenPillarId(pub.linkedThesisPillar);
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-accent/15 text-accent hover:bg-accent/25 transition"
                                  >
                                    <Sliders className="w-3 h-3" />
                                    <span>Taguchi Lab</span>
                                  </button>
                                )}
                                {pub.codeUrl && (
                                  <a
                                    href={pub.codeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1 text-[11px] font-mono text-muted hover:text-ink transition"
                                  >
                                    <Code2 className="w-3 h-3" />
                                    <span>Code</span>
                                  </a>
                                )}
                                {pub.paperUrl && (
                                  <a
                                    href={pub.paperUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1 text-[11px] font-mono text-muted hover:text-ink transition"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    <span>DOI</span>
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={(e) => copyBib(e, pub)}
                                  className="inline-flex items-center gap-1 text-[11px] font-mono text-muted hover:text-ink transition"
                                >
                                  {copiedId === pub.id ? (
                                    <Check className="w-3 h-3 text-accent" />
                                  ) : (
                                    <Copy className="w-3 h-3" />
                                  )}
                                  <span>BibTeX</span>
                                </button>
                              </div>
                            </div>

                            {isOpen && (
                              <div className="px-4 sm:px-5 pb-4 pt-2.5 border-t border-line bg-bg/60 space-y-2.5 text-xs text-muted">
                                <p className="leading-relaxed">{highlightAuthor(pub.authors)}</p>
                                <p className="font-mono text-[11px] text-muted">{pub.venue}</p>
                                {pub.myContribution && (
                                  <div className="rounded-lg border border-line bg-surface px-3 py-2 leading-relaxed">
                                    <strong className="text-ink font-medium">Role &amp; Credit: </strong>
                                    {pub.myContribution}
                                  </div>
                                )}
                                <ul className="space-y-1">
                                  {pub.highlights.map((h, idx) => (
                                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                                      <span>{h}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Research Role (FUMCARE) & Award */}
                {fumcare && (
                  <div className="relative">
                    <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-bg border-2 border-clay" />
                    <div className="rounded-xl border border-line bg-surface">
                      <button
                        type="button"
                        onClick={() => toggleExpand('work-fumcare')}
                        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                            <Briefcase className="w-3.5 h-3.5 text-clay" />
                            <span>{fumcare.period}</span>
                          </div>
                          <h4 className="font-medium text-sm text-ink">{fumcare.title}</h4>
                          <p className="text-xs text-muted">{fumcare.org}</p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-muted mt-1 shrink-0 transition-transform ${
                            expandedId === 'work-fumcare' ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      {expandedId === 'work-fumcare' && (
                        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-line text-xs text-muted leading-relaxed">
                          {fumcare.details}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {award && (
                  <div className="relative">
                    <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-bg border-2 border-clay" />
                    <div className="rounded-xl border border-line bg-surface">
                      <button
                        type="button"
                        onClick={() => toggleExpand('work-award')}
                        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                            <Award className="w-3.5 h-3.5 text-clay" />
                            <span>Honor · {award.period}</span>
                          </div>
                          <h4 className="font-medium text-sm text-ink">{award.title}</h4>
                          <p className="text-xs text-muted">{award.org} · {award.location}</p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-muted mt-1 shrink-0 transition-transform ${
                            expandedId === 'work-award' ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      {expandedId === 'work-award' && (
                        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-line text-xs text-muted leading-relaxed">
                          {award.details}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Industry Internships (Compact combined card) */}
                {internships.length > 0 && (
                  <div className="relative">
                    <span className="absolute -left-[29px] top-4 w-2.5 h-2.5 rounded-full bg-bg border-2 border-line" />
                    <div className="rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">
                      {internships.map((intern, i) => {
                        const key = `intern-${i}`;
                        const isOpen = expandedId === key;
                        return (
                          <div key={key}>
                            <button
                              type="button"
                              onClick={() => toggleExpand(key)}
                              className="w-full text-left px-4 sm:px-5 py-3.5 flex items-start justify-between gap-3 hover:bg-subtle/40 transition"
                            >
                              <div className="space-y-0.5">
                                <div className="font-mono text-[11px] text-muted">{intern.period}</div>
                                <div className="text-xs sm:text-sm font-medium text-ink">
                                  {intern.title} ·{' '}
                                  <span className="font-normal text-muted">{intern.org}</span>
                                </div>
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 text-muted mt-0.5 shrink-0 transition-transform ${
                                  isOpen ? 'rotate-180 text-accent' : ''
                                }`}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-4 sm:px-5 pb-3.5 pt-2 border-t border-line bg-bg/50 text-xs text-muted leading-relaxed">
                                {intern.details}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal 1: Table 1-1 Scope & Attribution */}
      {showScope && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setShowScope(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] rounded-2xl border border-line bg-surface shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-line bg-subtle/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-accent" />
                <h3 className="font-serif text-lg font-medium text-ink">
                  Thesis Study Design &amp; Table 1-1 Boundary
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowScope(false)}
                aria-label="Close scope modal"
                className="p-1.5 rounded-lg border border-line text-muted hover:text-ink transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4">
              <p className="text-xs sm:text-sm text-muted leading-relaxed">{thesisMeta.summary}</p>
              {thesisMeta.persianTitle && (
                <p dir="rtl" lang="fa" className="text-xs text-muted">
                  {thesisMeta.persianTitle}
                </p>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-line text-muted font-mono uppercase">
                      <th className="py-2 pr-4">Domain</th>
                      <th className="py-2 pr-4">Pre-Existing Lab / Team Art</th>
                      <th className="py-2">Original Thesis Contribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {thesisMeta.scopeTable.map((row) => (
                      <tr key={row.domain}>
                        <td className="py-2.5 pr-4 font-medium text-ink whitespace-nowrap">{row.domain}</td>
                        <td className="py-2.5 pr-4 text-muted">{row.existing}</td>
                        <td className="py-2.5 text-accent font-medium">{row.contribution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Thesis Interactive Pillar Lab */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPillarId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-line bg-bg shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-line bg-surface flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-accent uppercase tracking-wider">
                  M.Sc. Thesis Contribution {activePillar.number} / 04
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-ink truncate">
                  {activePillar.title}
                </h3>
              </div>
              <div className="hidden lg:flex items-center gap-1.5">
                {thesisMeta.pillars.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setOpenPillarId(p.id)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs border transition ${
                      p.id === openPillarId
                        ? 'bg-accent text-white dark:text-[#14171a] border-accent font-semibold'
                        : 'bg-subtle text-muted border-line hover:text-ink'
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOpenPillarId(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-line text-muted hover:text-ink transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
              <div className="grid md:grid-cols-12 gap-4 rounded-xl border border-line bg-surface p-4 items-center">
                <div className="md:col-span-4 rounded-lg overflow-hidden border border-line bg-subtle">
                  <img
                    src={assetUrl(activePillar.image)}
                    alt={activePillar.title}
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="px-2 py-0.5 rounded bg-accent/15 text-accent font-medium">
                      {activePillar.headlineMetric}
                    </span>
                    <span className="text-muted">{activePillar.subtitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{activePillar.summary}</p>
                </div>
              </div>
              {renderThesisLab(activePillar.id)}
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Publication Interactive Visual */}
      {openPaper && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={() => setOpenPaper(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[92vh] rounded-2xl border border-line bg-bg shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-line bg-surface flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-accent uppercase tracking-wider">
                  Interactive Paper Explainer · {openPaper.venue} ({openPaper.year})
                </div>
                <h3 className="font-serif text-lg font-medium text-ink truncate">{openPaper.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenPaper(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-line text-muted hover:text-ink transition"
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
