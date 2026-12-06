import React from 'react';
import { Github, Linkedin, GraduationCap, Mail, FileDown, ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { assetUrl } from '../utils/asset';

export default function Footer() {
  const links = [
    { label: 'GitHub', href: profile.links.github, icon: Github },
    { label: 'Scholar', href: profile.links.scholar, icon: GraduationCap },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ].filter((l) => Boolean(l.href));

  return (
    <footer className="py-10 bg-zinc-100/70 dark:bg-[#030304] border-t border-zinc-200 dark:border-white/[0.07]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
            {profile.name} <span className="text-zinc-400 font-normal">· {profile.location}</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            {profile.lab} · {profile.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25 transition"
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
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 transition"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-950 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
