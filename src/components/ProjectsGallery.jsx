import React, { useState, useEffect } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Users, ArrowUpRight } from 'lucide-react';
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
    <section id="projects" className="py-14 border-b border-zinc-200 dark:border-white/[0.08] lab-grid-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-1">
          <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Hardware &amp; Engineering · Click any project to inspect CAD, specs &amp; team attribution
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Hardware, CAD &amp; Systems Gallery
          </h2>
        </div>

        {/* Minimalist Gallery Grid (Details, Specs & Attribution open in Modal) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                className={`group cursor-pointer rounded-xl border bg-white dark:bg-[#09090c] overflow-hidden flex flex-col transition ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-500/30'
                    : isDimmed
                    ? 'opacity-45 border-zinc-200 dark:border-white/[0.07]'
                    : 'border-zinc-200 dark:border-white/[0.09] hover:border-zinc-400 dark:hover:border-white/25'
                }`}
              >
                <div className="relative h-36 bg-black overflow-hidden border-b border-zinc-200 dark:border-white/[0.07]">
                  {hasImg ? (
                    <>
                      <img
                        src={assetUrl(proj.images[0].src)}
                        alt={proj.title}
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 text-zinc-200 text-[10px] font-mono flex items-center gap-1 border border-white/10">
                        <ZoomIn className="w-3 h-3 text-sky-400" />
                        <span>{proj.images.length}</span>
                      </div>
                    </>
                  ) : (
                    <ProjectBlueprintSvg type={proj.blueprintType} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/80 text-zinc-200 border border-white/10">
                      {proj.category}
                    </span>
                    {isHighlighted && (
                      <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500 text-zinc-950">
                        {activeSkill}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                      <span>{proj.period}</span>
                      {proj.roleBadge && (
                        <span
                          className={`px-1.5 py-0.5 rounded border truncate max-w-[165px] ${
                            isTeam
                              ? 'border-amber-500/30 text-amber-600 dark:text-amber-300 bg-amber-500/10'
                              : 'border-white/10 text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/[0.04]'
                          }`}
                        >
                          {proj.roleBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition leading-snug">
                      {proj.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 dark:text-zinc-500 pt-2 border-t border-zinc-100 dark:border-white/[0.05]">
                    <span className="truncate">{proj.specs[0]}</span>
                    <span className="inline-flex items-center gap-0.5 text-zinc-600 dark:text-zinc-300 group-hover:text-sky-400 shrink-0">
                      Inspect <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (Houses All Project Details, Attribution & Specs) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] rounded-2xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#08080a] overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0d0d11] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-sky-600 dark:text-sky-400">
                  {selectedProject.category} · {selectedProject.period}
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-zinc-900 dark:text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {selectedProject.images.length > 0 ? (
                <div className="space-y-3">
                  <div className="relative rounded-xl overflow-hidden bg-black border border-white/10">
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
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/80 text-white border border-white/15 hover:bg-sky-500 hover:text-black transition"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setImgIndex((i) => (i + 1) % selectedProject.images.length)}
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/80 text-white border border-white/15 hover:bg-sky-500 hover:text-black transition"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  <p className="text-xs font-mono text-center text-zinc-500 dark:text-zinc-400">
                    [{imgIndex + 1}/{selectedProject.images.length}] {selectedProject.images[imgIndex].caption}
                  </p>
                  {selectedProject.images.length > 1 && (
                    <div className="flex justify-center gap-2 flex-wrap">
                      {selectedProject.images.map((im, idx) => (
                        <button
                          key={im.src}
                          onClick={() => setImgIndex(idx)}
                          className={`w-16 h-11 rounded-lg overflow-hidden border-2 transition ${
                            idx === imgIndex ? 'border-sky-400' : 'border-transparent opacity-55 hover:opacity-100'
                          }`}
                        >
                          <img src={assetUrl(im.src)} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                  <ProjectBlueprintSvg type={selectedProject.blueprintType} className="w-full max-h-[300px]" />
                </div>
              )}

              {selectedProject.ownershipNote && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-zinc-700 dark:text-zinc-200 flex items-start gap-2.5 leading-relaxed">
                  <Users className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-mono uppercase text-[11px] block text-amber-700 dark:text-amber-300 mb-0.5">
                      Role, Collaborators &amp; Hardware Boundary
                    </strong>
                    {selectedProject.ownershipNote}
                  </div>
                </div>
              )}

              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{selectedProject.summary}</p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.specs.map((sp) => (
                  <span
                    key={sp}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10"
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
