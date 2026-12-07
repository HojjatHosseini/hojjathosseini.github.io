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
    <footer className="py-10 bg-subtle/50 border-t border-line">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="font-serif font-medium text-base text-ink">
            {profile.name} <span className="text-muted text-xs font-sans">· {profile.location}</span>
          </div>
          <p className="text-xs text-muted">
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
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs border border-line bg-surface text-muted hover:text-ink hover:border-accent/50 transition"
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
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-accent text-white dark:text-[#14171a] hover:opacity-90 transition"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume PDF</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs border border-line bg-surface text-muted hover:text-ink transition"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
