import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, GraduationCap, Mail, FileDown, MapPin, Copy, Check, ArrowDown } from 'lucide-react';
import { profile, heroStats } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

const DOT_COLOR = {
  emerald: 'bg-emerald-400',
  sky: 'bg-sky-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
};

export default function HeroCanvas({ darkMode }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.68, y: 0.44, active: false });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedStat, setSelectedStat] = useState(null);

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
      if (!reducedMotion) t += 0.012;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.active ? mouseRef.current.x * w : w * 0.74;
      const my = mouseRef.current.active ? mouseRef.current.y * h : h * 0.45;

      const dipoles = [
        { x: mx - 64 + Math.sin(t) * 16, y: my - 32 + Math.cos(t * 0.8) * 9, angle: 0.25 },
        { x: mx + 10 + Math.cos(t * 1.1) * 18, y: my + 12 + Math.sin(t * 0.9) * 9, angle: -0.2 },
        { x: mx + 68 + Math.sin(t * 0.7 + 1) * 14, y: my - 16 + Math.cos(t * 1.2) * 10, angle: 0.5 },
      ];

      const spacing = 40;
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
            const r2 = dx * dx + dy * dy + 950;
            const r5 = Math.pow(r2, 2.5);
            const mxDir = Math.cos(d.angle);
            const myDir = Math.sin(d.angle);
            const mDotR = mxDir * dx + myDir * dy;
            bx += (3 * dx * mDotR - mxDir * r2) / r5;
            by += (3 * dy * mDotR - myDir * r2) / r5;
          }

          const mag = Math.hypot(bx, by);
          const norm = Math.min(1, mag * 620000);
          const angle = Math.atan2(by, bx);
          const len = 6 + norm * 10;

          const alpha = darkMode ? 0.045 + norm * 0.34 : 0.05 + norm * 0.24;
          ctx.strokeStyle =
            norm > 0.48
              ? `rgba(56, 189, 248, ${alpha})`
              : darkMode
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(24, 24, 27, ${alpha})`;
          ctx.lineWidth = 1;

          ctx.beginPath();
          ctx.moveTo(px - Math.cos(angle) * len * 0.5, py - Math.sin(angle) * len * 0.5);
          ctx.lineTo(px + Math.cos(angle) * len * 0.5, py + Math.sin(angle) * len * 0.5);
          ctx.stroke();
        }
      }

      dipoles.forEach((d, idx) => {
        const grad = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, 44);
        grad.addColorStop(0, idx === 1 ? 'rgba(16, 185, 129, 0.14)' : 'rgba(56, 189, 248, 0.16)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 44, 0, Math.PI * 2);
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
    { label: 'Scholar', href: profile.links.scholar, icon: GraduationCap },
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
      className="relative overflow-hidden border-b border-zinc-200 dark:border-white/[0.08]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left CV Identity Block */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{profile.university} · FUMCARE Lab · {profile.location}</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-zinc-900 dark:text-white">
                {profile.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-sky-600 dark:text-sky-400">
                {profile.role}
              </p>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="#thesis"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition"
              >
                <span>Explore Labs</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href={assetUrl(profile.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-zinc-950/90 text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 dark:hover:border-white/35 transition"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-950/80 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/30 transition"
                title={profile.email}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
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

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {socialButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target={btn.href.startsWith('http') ? '_blank' : undefined}
                    rel={btn.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{btn.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Compact Obsidian Hardware Preview */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white/90 dark:bg-[#0a0a0d]/95 p-2.5 shadow-2xl">
              <div className="rounded-lg overflow-hidden bg-black border border-zinc-200 dark:border-white/[0.06]">
                <img
                  src={assetUrl('images/emk-socket-photos.jpg')}
                  alt="ElectroMyoKinetic prosthetic socket and integrated FUM Hand v3"
                  className="w-full h-40 object-cover opacity-95 hover:scale-[1.02] transition duration-500"
                />
              </div>
              <div className="mt-2 px-1 flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                <span className="truncate">EMK Socket + Lab FUM Hand v3</span>
                <span className="text-sky-600 dark:text-sky-400 shrink-0">0.21 ms PC Infer</span>
              </div>
              <div className="mt-1 px-1 flex items-center justify-between font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                <span>80 KMG (300 Hz)</span>
                <span>8 sEMG (1 kHz)</span>
                <span>3 IMUs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist CV Key Metrics Strip (Details on click) */}
        <div className="mt-9 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white/85 dark:bg-[#09090c]/90 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-white/[0.07] grid grid-cols-2 sm:grid-cols-4">
          {heroStats.map((stat, idx) => {
            const active = selectedStat === idx;
            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => setSelectedStat(active ? null : idx)}
                className={`text-left px-4 py-3 transition hover:bg-zinc-100/70 dark:hover:bg-white/[0.03] ${
                  active ? 'bg-zinc-100/80 dark:bg-white/[0.04]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                    {stat.value}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLOR[stat.accent]}`} />
                    {stat.unit}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 truncate">
                  {stat.label}
                </div>
              </button>
            );
          })}
        </div>

        {selectedStat !== null && heroStats[selectedStat] && (
          <div className="mt-2 px-4 py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0b0b0f] text-xs text-zinc-600 dark:text-zinc-300 flex items-center justify-between gap-3">
            <span>
              <strong className="font-mono text-zinc-900 dark:text-white">{heroStats[selectedStat].label}: </strong>
              {heroStats[selectedStat].detail}
            </span>
            <button
              type="button"
              onClick={() => setSelectedStat(null)}
              className="font-mono text-[10px] text-zinc-400 hover:text-zinc-200 shrink-0"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
