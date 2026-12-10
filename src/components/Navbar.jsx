import React, { useState, useEffect } from 'react';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import { DressLogoIcon, WhatsAppIcon } from './Icons';
import { LANGUAGES } from '../data/translations';
import { openWhatsApp } from '../utils/whatsapp';

export default function Navbar({ lang, setLang, copy }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['home', 'services', 'work', 'about', 'visit'];
      const scrollPos = window.scrollY + 180;
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const docTop = el.getBoundingClientRect().top + window.scrollY;
          if (docTop <= scrollPos) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: copy.nav.home },
    { id: 'services', label: copy.nav.services },
    { id: 'work', label: copy.nav.work },
    { id: 'about', label: copy.nav.about },
    { id: 'visit', label: copy.nav.visit },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeaderWhatsApp = () => {
    const msg =
      lang === 'gu'
        ? 'નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મને સ્ટિચિંગ / ડિઝાઈન વિશે માહિતી જોઈએ છે.'
        : lang === 'hi'
        ? 'नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे स्टिचिंग और डिज़ाइन के बारे में जानकारी चाहिए।'
        : 'Hello Shaurya Designer Studio! I would like to inquire about custom stitching & designs.';
    openWhatsApp(msg);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/90 backdrop-blur-md shadow-[0_8px_30px_rgba(70,11,27,0.08)] border-b border-blush/80'
          : 'bg-ivory/75 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <div className="w-10 h-10 rounded-full bg-champagne border border-gold/40 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <DressLogoIcon className="w-7 h-7" />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-maroon">
              Shaurya
            </span>
            <span className="block text-[11px] sm:text-xs font-medium tracking-wider uppercase text-ink-muted -mt-0.5">
              Designer Studio
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/60 border border-blush/80 rounded-full px-1.5 py-1 shadow-sm shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap px-3 xl:px-4 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-maroon text-white shadow-sm'
                    : 'text-ink hover:text-maroon hover:bg-champagne/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Language Pill & WhatsApp CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {/* Trilingual Language Switcher matching UI pill */}
          <div className="relative flex items-center bg-white/85 border border-gold/35 rounded-full px-2.5 py-1 text-xs font-medium text-ink shadow-sm">
            <Globe className="w-3.5 h-3.5 text-maroon mr-1.5 shrink-0" />
            <div className="flex items-center gap-1">
              {LANGUAGES.slice()
                .reverse()
                .map((item, idx) => (
                  <React.Fragment key={item.code}>
                    {idx > 0 && <span className="text-gold/60">|</span>}
                    <button
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`px-1.5 py-0.5 rounded-full transition-colors ${
                        lang === item.code
                          ? 'bg-maroon/10 text-maroon font-bold'
                          : 'text-ink-muted hover:text-maroon'
                      }`}
                    >
                      {item.label}
                    </button>
                  </React.Fragment>
                ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleHeaderWhatsApp}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-deep hover:from-maroon-rich hover:to-maroon text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-card hover:shadow-boutique transition-all hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{copy.nav.whatsappBtn}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Compact mobile language toggle */}
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              className="flex items-center gap-1 bg-white/90 border border-gold/40 rounded-full px-2.5 py-1.5 text-xs font-semibold text-maroon"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{LANGUAGES.find((l) => l.code === lang)?.short}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-28 rounded-2xl bg-white shadow-boutique border border-blush p-1 z-50">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLang(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium ${
                      lang === l.code ? 'bg-maroon text-white' : 'text-ink hover:bg-champagne'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="p-2 rounded-full bg-white/80 border border-blush text-maroon"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-ivory/98 backdrop-blur-lg border-t border-blush px-4 py-4 space-y-2 shadow-boutique">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2.5 rounded-2xl text-sm font-medium text-left transition ${
                  activeSection === item.id
                    ? 'bg-maroon text-white'
                    : 'bg-white/80 text-ink border border-blush'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleHeaderWhatsApp}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-maroon text-white text-sm font-medium px-4 py-3 rounded-2xl shadow-card"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
            <span>{copy.nav.whatsappBtn}</span>
          </button>
        </div>
      )}
    </header>
  );
}
