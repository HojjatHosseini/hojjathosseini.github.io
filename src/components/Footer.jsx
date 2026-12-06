import React from 'react';
import { Github, Linkedin, GraduationCap, Mail, FileDown, ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

export default function Footer() {
  const links = [
    { label: 'GitHub', href: profile.links.github, icon: Github },
    { label: 'Google Scholar', href: profile.links.scholar, icon: GraduationCap },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
    { label: 'Personal Email', href: `mailto:${profile.email}`, icon: Mail },
    { label: 'Academic Email', href: profile.academicEmail ? `mailto:${profile.academicEmail}` : '', icon: Mail },
  ].filter((l) => Boolean(l.href));

  return (
    <footer className="py-12 bg-slate-100/80 dark:bg-[#0b1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-display font-bold text-lg text-slate-900 dark:text-white">{profile.name}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {profile.lab} · {profile.university}
            </p>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-500">
              {profile.email} {profile.academicEmail ? `· ${profile.academicEmail}` : ''} {profile.phone ? `· ${profile.phone}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 transition"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href={assetUrl(profile.cvUrl)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 transition"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume.pdf</span>
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 hover:text-sky-500 hover:border-sky-500/50 transition"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-500">
          <span>© 2026 {profile.name} · Hosted at ithenoa.github.io</span>
          <span>All shared papers &amp; lab infrastructure explicitly credited by author role &amp; Thesis Table 1-1</span>
        </div>
      </div>
    </footer>
  );
}
