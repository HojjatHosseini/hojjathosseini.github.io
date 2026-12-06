import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, GraduationCap, Mail, FileDown, MapPin, Sparkles, ArrowDownRight, Copy, Check } from 'lucide-react';
import { profile, heroStats } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

const ACCENT_MAP = {
  emerald: 'text-emerald-500 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  sky: 'text-sky-500 dark:text-sky-400 border-sky-500/30 bg-sky-500/10',
  amber: 'text-amber-500 dark:text-amber-400 border-amber-500/30 bg-amber-500/10',
  rose: 'text-rose-500 dark:text-rose-400 border-rose-500/30 bg-rose-500/10',
};

export default function HeroCanvas({ darkMode }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.65, y: 0.45, active: false });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let animId;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      if (!reducedMotion) t += 0.015;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Three magnetic dipoles inspired by prior implanted FDP, FCR, and FDS tags
      const mx = mouseRef.current.active ? mouseRef.current.x * w : w * 0.72;
      const my = mouseRef.current.active ? mouseRef.current.y * h : h * 0.48;

      const dipoles = [
        { x: mx - 68 + Math.sin(t) * 18, y: my - 36 + Math.cos(t * 0.8) * 10, angle: 0.25 },
        { x: mx + 12 + Math.cos(t * 1.1) * 20, y: my + 12 + Math.sin(t * 0.9) * 10, angle: -0.2 },
        { x: mx + 72 + Math.sin(t * 0.7 + 1) * 16, y: my - 18 + Math.cos(t * 1.2) * 12, angle: 0.5 },
      ];

      const spacing = 36;
      const cols = Math.ceil(w / spacing);
      const rows = Math.ceil(h / spacing);

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const px = c * spacing;
          const py = r * spacing;

          let bx = 0;
          let by = 0;
          for (const d of dipoles) {
            const dx = px - d.x;
            const dy = py - d.y;
            const r2 = dx * dx + dy * dy + 900;
            const r5 = Math.pow(r2, 2.5);
            const mxDir = Math.cos(d.angle);
            const myDir = Math.sin(d.angle);
            const mDotR = mxDir * dx + myDir * dy;
            bx += (3 * dx * mDotR - mxDir * r2) / r5;
            by += (3 * dy * mDotR - myDir * r2) / r5;
          }

          const mag = Math.hypot(bx, by);
          const norm = Math.min(1, mag * 650000);
          const angle = Math.atan2(by, bx);
          const len = 7 + norm * 12;

          const alpha = darkMode ? 0.08 + norm * 0.42 : 0.07 + norm * 0.28;
          ctx.strokeStyle =
            norm > 0.45
              ? `rgba(56, 189, 248, ${alpha})`
              : darkMode
              ? `rgba(148, 163, 184, ${alpha})`
              : `rgba(71, 85, 105, ${alpha})`;
          ctx.lineWidth = 1.15;

          ctx.beginPath();
          ctx.moveTo(px - Math.cos(angle) * len * 0.5, py - Math.sin(angle) * len * 0.5);
          ctx.lineTo(px + Math.cos(angle) * len * 0.5, py + Math.sin(angle) * len * 0.5);
          ctx.stroke();

          if (norm > 0.35) {
            ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.9})`;
            ctx.beginPath();
            ctx.arc(px + Math.cos(angle) * len * 0.5, py + Math.sin(angle) * len * 0.5, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      dipoles.forEach((d, idx) => {
        const grad = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, 38);
        grad.addColorStop(0, idx === 1 ? 'rgba(245, 158, 11, 0.28)' : 'rgba(56, 189, 248, 0.32)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 38, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reducedMotion) animId = requestAnimationFrame(drawFrame);
    };

    drawFrame();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [darkMode]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const socialButtons = [
    { label: 'GitHub', href: profile.links.github, icon: Github },
    { label: 'Google Scholar', href: profile.links.scholar, icon: GraduationCap },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Research Portfolio · Move cursor to perturb KMG dipole field</span>
            </div>

            <div className="flex items-center gap-4">
              {profile.avatarUrl && (
                <img
                  src={assetUrl(profile.avatarUrl)}
                  alt={profile.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-sky-500/40 shadow-lg"
                />
              )}
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                  {profile.name}
                </h1>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-sky-600 dark:text-sky-400">
                  {profile.role}
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                {profile.university} · {profile.location}
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
              <span>FUMCARE Lab</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#thesis"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 shadow-lg shadow-sky-500/20 transition"
              >
                <span>Explore Interactive Thesis Labs</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={assetUrl(profile.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-800/85 text-slate-800 dark:text-slate-100 hover:border-sky-500/60 transition"
              >
                <FileDown className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {socialButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target={btn.href.startsWith('http') ? '_blank' : undefined}
                    rel={btn.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700/80 bg-white/75 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{btn.label}</span>
                  </a>
                );
              })}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-700/80 bg-white/75 dark:bg-slate-800/75 text-slate-600 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition"
                title={profile.email}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white/90 dark:bg-[#1e293b]/90 backdrop-blur-md p-4 shadow-xl">
              <div className="flex items-center justify-between mb-3 gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  EMK Socket · Integrated Thesis Platform
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  80 KMG + 8 sEMG + 3 IMU
                </span>
              </div>
              <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700">
                <img
                  src={assetUrl('images/emk-socket-photos.jpg')}
                  alt="ElectroMyoKinetic prosthetic socket and integrated FUM Hand v3"
                  className="w-full h-52 sm:h-60 object-cover hover:scale-[1.02] transition duration-500"
                />
              </div>
              <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2 font-mono">
                <span>Custom 3D-Scanned Chassis &amp; BIOMEC Probes</span>
                <span className="text-slate-400">+ Lab FUM Hand v3</span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                <div className="rounded-lg bg-slate-100 dark:bg-slate-800/90 px-2 py-2 border border-slate-200/70 dark:border-slate-700/60">
                  <div className="text-sky-600 dark:text-sky-400 font-semibold">300 Hz</div>
                  <div className="text-slate-500 dark:text-slate-400 text-[10px]">CAN-FD KMG</div>
                </div>
                <div className="rounded-lg bg-slate-100 dark:bg-slate-800/90 px-2 py-2 border border-slate-200/70 dark:border-slate-700/60">
                  <div className="text-amber-600 dark:text-amber-400 font-semibold">1000 Hz</div>
                  <div className="text-slate-500 dark:text-slate-400 text-[10px]">Dry sEMG</div>
                </div>
                <div className="rounded-lg bg-slate-100 dark:bg-slate-800/90 px-2 py-2 border border-slate-200/70 dark:border-slate-700/60">
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold">0.21 ms</div>
                  <div className="text-slate-500 dark:text-slate-400 text-[10px]">PC Model Infer</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Telemetry Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#1e293b]/85 backdrop-blur-sm p-5 hover:border-sky-500/40 transition"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </span>
                <span className={`font-mono text-[11px] px-2 py-0.5 rounded-md border ${ACCENT_MAP[stat.accent]}`}>
                  {stat.unit}
                </span>
              </div>
              <div className="mt-2 font-semibold text-sm text-slate-800 dark:text-slate-100">{stat.label}</div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
