import React, { useState } from 'react';
import { Github, Linkedin, GraduationCap, Mail, FileDown, MapPin, Copy, Check, ArrowDown } from 'lucide-react';
import { profile, heroStats } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

export default function HeroCanvas() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedStat, setSelectedStat] = useState(null);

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
    <section id="top" className="border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-16 sm:pb-16 space-y-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Calm Editorial Identity */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>{profile.university} · FUMCARE Lab · {profile.location}</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink">
                {profile.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-accent">
                {profile.role}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-xl">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#timeline"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
              >
                <span>Explore Timeline</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href={assetUrl(profile.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-line bg-surface text-ink hover:border-accent/60 transition"
              >
                <FileDown className="w-3.5 h-3.5 text-accent" />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-line bg-surface text-muted hover:text-ink hover:border-accent/50 transition"
                title={profile.email}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accent" />
                    <span className="text-accent">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
              {socialButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <a
                    key={btn.label}
                    href={btn.href}
                    target={btn.href.startsWith('http') ? '_blank' : undefined}
                    rel={btn.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink transition"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{btn.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Calm Hardware Snapshot */}
          <div className="lg:col-span-4">
            <figure className="rounded-xl border border-line bg-surface p-2.5 shadow-sm">
              <div className="rounded-lg overflow-hidden bg-subtle border border-line">
                <img
                  src={assetUrl('images/emk-socket-photos.jpg')}
                  alt="ElectroMyoKinetic prosthetic socket and integrated FUM Hand v3"
                  className="w-full h-44 object-cover"
                />
              </div>
              <figcaption className="mt-2 px-1 flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
                <span className="truncate">EMK Socket + Lab FUM Hand v3</span>
                <span className="text-accent shrink-0">0.21 ms PC</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Minimal 4-Number Highlight Strip (Click for 1-line context) */}
        <div className="space-y-2">
          <div className="rounded-xl border border-line bg-surface divide-y sm:divide-y-0 sm:divide-x divide-line grid grid-cols-2 sm:grid-cols-4 overflow-hidden">
            {heroStats.map((stat, idx) => {
              const active = selectedStat === idx;
              return (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => setSelectedStat(active ? null : idx)}
                  className={`text-left px-4 py-3 transition hover:bg-subtle/60 ${
                    active ? 'bg-subtle/80' : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-xl font-medium text-ink">{stat.value}</span>
                    <span className="font-mono text-[10px] text-accent">{stat.unit}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted truncate">{stat.label}</div>
                </button>
              );
            })}
          </div>

          {selectedStat !== null && heroStats[selectedStat] && (
            <div className="px-4 py-2.5 rounded-lg border border-line bg-surface text-xs text-muted flex items-center justify-between gap-3">
              <span>
                <strong className="text-ink font-medium">{heroStats[selectedStat].label}: </strong>
                {heroStats[selectedStat].detail}
              </span>
              <button
                type="button"
                onClick={() => setSelectedStat(null)}
                className="font-mono text-[11px] text-muted hover:text-ink shrink-0"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
