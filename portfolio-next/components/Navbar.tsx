'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { NAV_LINKS, PROFILE } from '@/data/portfolio-data';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFragment, setActiveFragment] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const scrollPosition = window.scrollY + 120;
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.fragment);
        if (!section) continue;
        const { offsetTop, offsetHeight } = section;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveFragment(link.fragment);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 w-full bg-white transition-all duration-300 ${
        isScrolled ? 'border-b border-gray-100 shadow-sm py-4' : 'py-5'
      }`}
    >
      <div className="max-w-container mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo: PM. */}
        <a href="#home" onClick={closeMenu} className="font-display font-extrabold text-2xl tracking-tight text-gray-950 flex items-center">
          PM<span className="text-[#0f9f6e]">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeFragment === link.fragment;
            return (
              <a
                key={link.fragment}
                href={`#${link.fragment}`}
                className={`transition-colors ${
                  isActive ? 'text-gray-950 font-semibold' : 'hover:text-gray-950'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button: Resume */}
        <div className="hidden md:flex items-center">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand-primary text-sm px-5 py-2.5"
          >
            <Icon name="download" size={15} /> Resume
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((o) => !o)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-gray-700 hover:text-black"
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex flex-col gap-3 text-sm font-medium text-gray-700">
          {NAV_LINKS.map((link) => (
            <a
              key={link.fragment}
              href={`#${link.fragment}`}
              onClick={closeMenu}
              className={`py-1.5 ${
                activeFragment === link.fragment ? 'text-[#0f9f6e] font-semibold' : 'hover:text-black'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand-primary text-sm px-5 py-2.5 mt-2 justify-center"
          >
            <Icon name="download" size={15} /> Resume
          </a>
        </nav>
      )}
    </header>
  );
}
