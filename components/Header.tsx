'use client';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How We Work', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'Why KSK', href: '#why-choose-us' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-navy-950/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-gold-500/10'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#hero"><Logo size="sm" variant="full" /></a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="text-xs font-medium text-white/70 hover:text-gold-400 transition-colors duration-200 tracking-wide relative group"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {link.label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <a href="tel:+919891216570" className="flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 transition-colors">
              <Phone size={14} />
              <span className="font-medium">+91 98912 16570</span>
            </a>
            <a href="#schedule" className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold">
              Book a Call
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="xl:hidden text-white/80 hover:text-gold-400 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-navy-950/98 backdrop-blur-md border-t border-gold-500/10">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                className="block text-base font-medium text-white/70 hover:text-gold-400 transition-colors py-2 border-b border-white/5">
                {link.label}
              </a>
            ))}
            <a href="#schedule" onClick={() => setMenuOpen(false)}
              className="btn-primary block text-center px-6 py-3 rounded-lg text-sm font-semibold mt-4">
              Book a Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
