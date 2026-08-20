'use client';

import Icon from './Icon';
import { PROFILE, SOCIAL_LINKS } from '@/data/portfolio-data';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-12 text-gray-900">
      <div className="max-w-container mx-auto px-6 flex flex-col items-center gap-6 text-center">
        {/* PM. logo */}
        <div className="font-display font-extrabold text-2xl tracking-tight text-gray-950 flex items-center">
          PM<span className="text-[#0f9f6e]">.</span>
        </div>

        {/* Social Icons */}
        <nav aria-label="Social links" className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.icon === 'mail' ? undefined : '_blank'}
              rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
              aria-label={link.label}
              className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#0f9f6e] hover:border-[#0f9f6e] transition-colors"
            >
              <Icon name={link.icon} size={15} />
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="font-mono text-xs text-gray-500 m-0">
          &copy; {year} {PROFILE.name} &bull; Computer Engineering Student &amp; Developer
        </p>
      </div>
    </footer>
  );
}
