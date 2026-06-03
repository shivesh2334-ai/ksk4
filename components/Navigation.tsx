'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPANY } from '@/lib/data';
import { KSKLogo } from './KSKLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  {
    label: 'Services',
    href: '#services',
    children: [
      { label: 'Project Planning & Funding', href: '#services' },
      { label: 'Real Estate Advisory', href: '#services' },
      { label: 'Investment Planning', href: '#services' },
      { label: 'Sales & Training', href: '#services' },
    ],
  },
  { label: 'Our Team', href: '#team' },
  { label: 'Clients', href: '#clients' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-navy-900/98 backdrop-blur-xl shadow-navy border-b border-white/5'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <button
              onClick={() => scrollTo('#hero')}
              className="flex items-center gap-3 flex-shrink-0 group"
              aria-label="KSK Advisors – home"
            >
              <KSKLogo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col">
                <span
                  className="font-display text-white font-700 text-lg leading-tight tracking-tight"
                  style={{ fontWeight: 700, fontFamily: 'Playfair Display, serif' }}
                >
                  KSK Advisors
                </span>
                <span
                  className="text-gold-400 text-xs tracking-widest font-sans hidden sm:block"
                  style={{ letterSpacing: '0.12em', fontSize: '9px', color: '#DAAA2A' }}
                >
                  BANKING EXPERIENCE
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={cn(
                        'nav-link flex items-center gap-1 px-3 py-2 rounded-lg text-sm',
                        activeDropdown === link.label && 'text-gold-400'
                      )}
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          'w-3 h-3 transition-transform duration-200',
                          activeDropdown === link.label && 'rotate-180'
                        )}
                      />
                    </button>
                    {activeDropdown === link.label && (
                      <div className="absolute top-full left-0 mt-1 w-64 rounded-xl overflow-hidden shadow-glass border border-white/10 bg-navy-800/98 backdrop-blur-xl">
                        {link.children.map((child) => (
                          <button
                            key={child.label}
                            onClick={() => scrollTo(child.href)}
                            className="w-full text-left px-4 py-3 text-sm text-white/70 hover:text-gold-400 hover:bg-white/5 transition-colors duration-150 font-sans"
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="nav-link px-3 py-2 rounded-lg text-sm"
                  >
                    {link.label}
                  </button>
                )
              )}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-1.5 text-sm text-white/60 hover:text-gold-400 transition-colors duration-200 font-sans"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="text-xs">{COMPANY.phoneDisplay}</span>
              </a>
              <button
                onClick={() => scrollTo('#demo')}
                className="btn-gold text-sm px-5 py-2.5"
              >
                Book Free Consultation
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white/80 hover:text-gold-400 hover:bg-white/5 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={cn(
            'absolute right-0 top-0 bottom-0 w-80 max-w-full transition-transform duration-400',
            'bg-navy-900 border-l border-white/10 flex flex-col',
            isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <KSKLogo className="h-8 w-8" />
              <span className="font-display text-white font-700 text-base" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
                KSK Advisors
              </span>
            </div>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="w-full text-left px-4 py-3 rounded-xl text-white/75 hover:text-gold-400 hover:bg-white/5 transition-all duration-200 font-sans text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-4 py-6 border-t border-white/10 space-y-3">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-white/60 hover:text-gold-400 transition-colors px-4 font-sans text-sm"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phoneDisplay}
            </a>
            <button
              onClick={() => scrollTo('#demo')}
              className="btn-gold w-full justify-center text-sm"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
