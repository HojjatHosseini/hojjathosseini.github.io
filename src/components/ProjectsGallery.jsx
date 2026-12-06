import React, { useState, useEffect } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Wrench, Users } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';
import ProjectBlueprintSvg from './ProjectBlueprintSvg';

export default function ProjectsGallery({ activeSkill }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (!selectedProject) return;
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowRight' && selectedProject.images.length > 1) {
        setImgIndex((i) => (i + 1) % selectedProject.images.length);
      }
      if (e.key === 'ArrowLeft' && selectedProject.images.length > 1) {
        setImgIndex((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const openModal = (proj) => {
    setSelectedProject(proj);
    setImgIndex(0);
  };

  return (
    <section id="projects" className="py-20 border-b border-slate-200/80 dark:border-slate-800/80 lab-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
            <Wrench className="w-3.5 h-3.5" />
            <span>3D CAD Assemblies, Prototypes &amp; Technical Blueprints</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Hardware, CAD &amp; Systems Gallery
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Click any card to inspect SolidWorks models, prototype builds, schematics, and explicit team/lab hardware ownership notes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => {
            const hasImg = proj.images && proj.images.length > 0;
            const isHighlighted =
              activeSkill &&
              proj.skills.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase()));
            const isDimmed = Boolean(activeSkill) && !isHighlighted;
            const isTeam = proj.roleBadge?.toLowerCase().includes('team') || proj.roleBadge?.includes('3rd');

            return (
              <div
                key={proj.id}
                onClick={() => openModal(proj)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(proj);
                  }
                }}
                className={`group cursor-pointer rounded-2xl border bg-white dark:bg-[#1e293b] overflow-hidden flex flex-col transition hover:shadow-xl ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-500/30'
                    : isDimmed
                    ? 'opacity-60 border-slate-200/80 dark:border-slate-800'
                    : 'border-slate-200/90 dark:border-slate-700/80 hover:border-sky-500/50'
                }`}
              >
                <div className="relative h-48 bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-700/70">
                  {hasImg ? (
                    <>
                      <img
                        src={assetUrl(proj.images[0].src)}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-mono flex items-center gap-1 backdrop-blur-sm">
                        <ZoomIn className="w-3 h-3 text-sky-400" />
                        <span>{proj.images.length} {proj.images.length === 1 ? 'view' : 'views'}</span>
                      </div>
                    </>
                  ) : (
                    <ProjectBlueprintSvg type={proj.blueprintType} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {isHighlighted && (
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500 text-slate-950">
                        Match: {activeSkill}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-950/80 text-sky-300 border border-white/10 backdrop-blur-sm">
                      {proj.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{proj.period}</div>
                    {proj.roleBadge && (
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          isTeam
                            ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                            : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        {proj.roleBadge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {proj.summary}
                  </p>
                  {proj.ownershipNote && (
                    <p className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/70 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {proj.ownershipNote}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.specs.map((spec) => (
                      <span
                        key={spec}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] rounded-2xl border border-slate-700 bg-white dark:bg-[#0f172a] overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-sky-600 dark:text-sky-400">
                  {selectedProject.category} · {selectedProject.period}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {selectedProject.images.length > 0 ? (
                <div className="space-y-3">
                  <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                    <img
                      src={assetUrl(selectedProject.images[imgIndex].src)}
                      alt={selectedProject.images[imgIndex].caption}
                      className="w-full max-h-[420px] object-contain mx-auto"
                    />
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setImgIndex((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length)
                          }
                          aria-label="Previous image"
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white hover:bg-sky-500 hover:text-slate-950 transition"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setImgIndex((i) => (i + 1) % selectedProject.images.length)}
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 text-white hover:bg-sky-500 hover:text-slate-950 transition"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  <p className="text-xs font-mono text-center text-slate-500 dark:text-slate-400">
                    [{imgIndex + 1}/{selectedProject.images.length}] {selectedProject.images[imgIndex].caption}
                  </p>
                  {selectedProject.images.length > 1 && (
                    <div className="flex justify-center gap-2 flex-wrap">
                      {selectedProject.images.map((im, idx) => (
                        <button
                          key={im.src}
                          onClick={() => setImgIndex(idx)}
                          className={`w-16 h-11 rounded-lg overflow-hidden border-2 transition ${
                            idx === imgIndex ? 'border-sky-500' : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={assetUrl(im.src)} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <ProjectBlueprintSvg type={selectedProject.blueprintType} className="w-full max-h-[300px]" />
                </div>
              )}

              {selectedProject.ownershipNote && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2.5 leading-relaxed">
                  <Users className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-mono uppercase text-[11px] block text-amber-700 dark:text-amber-300 mb-0.5">
                      Role, Collaborators &amp; Hardware Boundary
                    </strong>
                    {selectedProject.ownershipNote}
                  </div>
                </div>
              )}

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{selectedProject.summary}</p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.specs.map((sp) => (
                  <span
                    key={sp}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25"
                  >
                    {sp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
