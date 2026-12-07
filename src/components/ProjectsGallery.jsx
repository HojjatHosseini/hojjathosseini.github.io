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
    <section id="projects" className="py-16 border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Hardware, Software &amp; Blueprints
          </p>
          <h2 className="font-serif text-3xl font-medium text-ink tracking-tight">
            Selected Engineering Builds
          </h2>
          <p className="text-sm text-muted">
            Click any card to open high-resolution photos, CAD schematics, specs, and explicit team/lab hardware boundaries.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                className={`group cursor-pointer rounded-xl border bg-surface overflow-hidden flex flex-col transition hover:shadow-md ${
                  isHighlighted
                    ? 'border-accent ring-2 ring-accent/25'
                    : isDimmed
                    ? 'opacity-45 border-line'
                    : 'border-line hover:border-accent/50'
                }`}
              >
                <div className="relative h-36 bg-subtle overflow-hidden border-b border-line">
                  {hasImg ? (
                    <>
                      <img
                        src={assetUrl(proj.images[0].src)}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono inline-flex items-center gap-1">
                        <ZoomIn className="w-3 h-3" />
                        {proj.images.length}
                      </span>
                    </>
                  ) : (
                    <ProjectBlueprintSvg type={proj.blueprintType} className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
                      <span>{proj.category}</span>
                      {proj.roleBadge && (
                        <span
                          className={`px-1.5 py-0.5 rounded border truncate max-w-[155px] ${
                            isTeam
                              ? 'border-clay/35 bg-clay/10 text-clay'
                              : 'border-line bg-subtle text-muted'
                          }`}
                        >
                          {proj.roleBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-medium text-sm text-ink group-hover:text-accent transition leading-snug">
                      {proj.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-muted pt-2 border-t border-line">
                    <span className="truncate">{proj.period}</span>
                    <span className="inline-flex items-center gap-0.5 text-ink group-hover:text-accent shrink-0">
                      Open <ArrowUpRight className="w-3 h-3" />
                    </span>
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
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] rounded-2xl border border-line bg-surface overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-line bg-subtle/40 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-accent">
                  {selectedProject.category} · {selectedProject.period}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-ink">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-line text-muted hover:text-ink transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {selectedProject.images.length > 0 ? (
                <div className="space-y-3">
                  <div className="relative rounded-xl overflow-hidden bg-subtle border border-line">
                    <img
                      src={assetUrl(selectedProject.images[imgIndex].src)}
                      alt={selectedProject.images[imgIndex].caption}
                      className="w-full max-h-[420px] object-contain mx-auto"
                    />
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setImgIndex((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length)
                          }
                          aria-label="Previous image"
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 text-white hover:bg-accent transition"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setImgIndex((i) => (i + 1) % selectedProject.images.length)}
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 text-white hover:bg-accent transition"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  <p className="text-xs font-mono text-center text-muted">
                    [{imgIndex + 1}/{selectedProject.images.length}] {selectedProject.images[imgIndex].caption}
                  </p>
                  {selectedProject.images.length > 1 && (
                    <div className="flex justify-center gap-2 flex-wrap">
                      {selectedProject.images.map((im, idx) => (
                        <button
                          key={im.src}
                          type="button"
                          onClick={() => setImgIndex(idx)}
                          className={`w-16 h-11 rounded-lg overflow-hidden border-2 transition ${
                            idx === imgIndex ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={assetUrl(im.src)} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-line bg-subtle">
                  <ProjectBlueprintSvg type={selectedProject.blueprintType} className="w-full max-h-[300px]" />
                </div>
              )}

              {selectedProject.ownershipNote && (
                <div className="rounded-xl border border-clay/30 bg-clay/10 p-3.5 text-xs text-ink flex items-start gap-2.5 leading-relaxed">
                  <Users className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-mono uppercase text-[11px] block text-clay mb-0.5">
                      Role, Collaborators &amp; Hardware Boundary
                    </strong>
                    {selectedProject.ownershipNote}
                  </div>
                </div>
              )}

              <p className="text-sm text-muted leading-relaxed">{selectedProject.summary}</p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.specs.map((sp) => (
                  <span
                    key={sp}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-subtle text-ink border border-line"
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
