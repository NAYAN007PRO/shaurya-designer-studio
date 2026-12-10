import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { ArrowRight, Eye, Sparkles, ArrowDown, Move3d } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';
import { BotanicalCorner, WhatsAppIcon } from './Icons';
import { OUTFITS_3D } from '../data/translations';
import { openWhatsApp } from '../utils/whatsapp';

/**
 * Compute smooth 3D orbital carousel position for each garment layer
 * based on continuous scroll progress in [0, 1].
 */
function getOutfit3DStyle(index, total, progress, pointer) {
  // Centers spaced evenly so index 0 is front-facing at scroll=0
  const maxIdx = total - 1;
  const cursor = progress * maxIdx; // [0 .. 3]
  const delta = index - cursor; // negative = already scrolled past, positive = upcoming
  const absDelta = Math.abs(delta);

  const clamped = Math.max(-1.4, Math.min(1.4, delta));
  const rotateY = clamped * 44 + pointer.x * 10 * Math.max(0, 1 - absDelta);
  const rotateX = -pointer.y * 7 * Math.max(0, 1 - absDelta);
  const translateX = clamped * 90;
  const translateZ = -absDelta * 190;
  const scale = Math.max(0.72, 1 - absDelta * 0.19);
  const opacity = absDelta >= 1.05 ? 0 : Math.max(0, 1 - Math.pow(absDelta, 1.35));
  const blur = absDelta > 0.35 ? Math.min(6, (absDelta - 0.35) * 6) : 0;

  return {
    transform: `perspective(1400px) translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
    opacity,
    zIndex: Math.round((1 - absDelta) * 20),
    filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none',
    pointerEvents: absDelta < 0.45 ? 'auto' : 'none',
  };
}

export default function Hero3DScrollShowcase({ lang, copy }) {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [progressValue, setProgressValue] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [sweepKey, setSweepKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    scrollProgressRef.current = clamped;
    setProgressValue(clamped);

    const nextIdx = Math.min(
      OUTFITS_3D.length - 1,
      Math.max(0, Math.round(clamped * (OUTFITS_3D.length - 1)))
    );
    setActiveIndex((prev) => {
      if (prev !== nextIdx) {
        setSweepKey((k) => k + 1);
      }
      return nextIdx;
    });
  });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setPointer({ x: 0, y: 0 });
  };

  const jumpToOutfit = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.offsetTop;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (scrollable * idx) / (OUTFITS_3D.length - 1);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentOutfit = OUTFITS_3D[activeIndex];

  const handleHeroWhatsApp = (withLook = false) => {
    const lookName = currentOutfit.title[lang];
    if (withLook) {
      const msg =
        lang === 'gu'
          ? `નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મને "${lookName}" ડિઝાઈન ખૂબ ગમી. તેની સ્ટિચિંગ અને માપ માટે પૂછપરછ કરવી છે.`
          : lang === 'hi'
          ? `नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे "${lookName}" डिज़ाइन बहुत पसंद आया। इसकी स्टिचिंग और नाप के बारे में बात करनी है।`
          : `Hello Shaurya Designer Studio! I loved the "${lookName}" look from your 3D showcase and want to inquire about custom stitching.`;
      openWhatsApp(msg);
    } else {
      const msg =
        lang === 'gu'
          ? 'નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મારે કસ્ટમ સ્ટિચિંગ / ડિઝાઈન વિશે પૂછપરછ કરવી છે.'
          : lang === 'hi'
          ? 'नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे कस्टम स्टिचिंग और डिज़ाइन के बारे में पूछना है।'
          : 'Hello Shaurya Designer Studio! I would like to inquire about bespoke tailoring.';
      openWhatsApp(msg);
    }
  };

  // Preload outfit images so 3D scroll switches are instantaneous
  useEffect(() => {
    OUTFITS_3D.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[265vh] lg:h-[300vh] bg-boutique-silk"
    >
      {/* Sticky Full-Viewport 3D Showcase Runway */}
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="sticky top-[72px] h-[calc(100vh-72px)] min-h-[580px] w-full overflow-hidden flex flex-col justify-between py-2 sm:py-3"
      >
        {/* Botanical Corner Flourishes tucked strictly along outer screen edges */}
        <BotanicalCorner className="pointer-events-none hidden xl:block absolute -left-16 top-2 w-28 opacity-40 z-10" />
        <BotanicalCorner className="pointer-events-none absolute -right-10 bottom-4 w-32 sm:w-44 rotate-180 opacity-50 z-10" />

        {/* Flowing Burgundy Silk Wave SVG confined strictly to the right 3D stage */}
        <div
          className="pointer-events-none hidden lg:block absolute right-0 left-[47%] top-1/2 -translate-y-1/2 h-[65%] z-0 opacity-25 [mask-image:linear-gradient(to_right,transparent_0%,black_32%,black_100%)]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1000 420" className="w-full h-full object-cover" preserveAspectRatio="none">
            <defs>
              <linearGradient id="silkBg" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#FBF5EF" stopOpacity="0" />
                <stop offset="45%" stopColor="#6B142C" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#460B1B" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M40,340 C260,230 440,360 660,200 C820,85 920,135 1000,80 L1000,260 C840,340 680,280 500,385 C320,435 160,400 40,340 Z"
              fill="url(#silkBg)"
            />
          </svg>
        </div>

        {/* Real Three.js 3D Silk Ribbon, Filigree Rings & Gold Zari Dust */}
        <Hero3DCanvas
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          activeIndex={activeIndex}
        />

        {/* Main Content Grid */}
        <div className="relative z-20 max-w-7xl mx-auto w-full flex-1 px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-8 items-center">
          {/* Left Column: Headline, Subtitle, CTAs & Dynamic Active Outfit Details */}
          <div className="lg:col-span-6 relative z-30 space-y-3 sm:space-y-4 text-center lg:text-left">
            <h1 className="font-gujarati text-[1.6rem] sm:text-4xl lg:text-[2.7rem] font-bold text-maroon leading-[1.45] sm:leading-[1.44] tracking-[0.01em]">
              {copy.hero.headlineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="text-xs sm:text-base lg:text-[16.5px] text-ink-muted max-w-xl mx-auto lg:mx-0 leading-[1.7] tracking-normal font-medium">
              {copy.hero.subtitle}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => handleHeroWhatsApp(false)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-deep hover:from-maroon-rich hover:to-maroon text-white font-medium text-xs sm:text-sm lg:text-base px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-boutique hover:scale-[1.02] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span>{copy.hero.ctaWhatsapp}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex items-center gap-2 bg-white/85 hover:bg-white text-maroon border border-maroon/25 font-semibold text-xs sm:text-sm lg:text-base px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-card hover:shadow-boutique transition-all"
              >
                <Eye className="w-4 h-4 text-maroon" />
                <span>{copy.hero.ctaWork}</span>
              </button>
            </div>

            {/* —— પરંપરા • ગુણવત્તા • સ્ટાઈલ —— */}
            <div className="hidden sm:flex items-center justify-center lg:justify-start gap-3 pt-0.5 text-xs sm:text-sm font-semibold tracking-wide text-maroon/85">
              <span className="h-[1px] w-8 sm:w-10 bg-gold/70" />
              <span>{copy.hero.pillars.join('  •  ')}</span>
              <span className="h-[1px] w-8 sm:w-10 bg-gold/70" />
            </div>

            {/* Live Scroll-Synced 3D Outfit Spotlight Card (desktop & tablet) */}
            <div className="hidden md:block max-w-lg mx-auto lg:mx-0 pt-0.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentOutfit.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white/80 backdrop-blur-md border border-gold/40 rounded-2xl p-3 sm:p-3.5 shadow-card text-left"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-maroon bg-champagne px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3 text-gold-dark" />
                      Look {currentOutfit.step} / 0{OUTFITS_3D.length}
                    </span>
                    <span className="text-[11px] font-semibold text-ink-muted">
                      {currentOutfit.turnaround[lang]}
                    </span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                    {currentOutfit.title[lang]}
                  </h2>
                  <p className="text-xs text-ink-muted mt-0.5 line-clamp-1">
                    {currentOutfit.subtitle[lang]}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {currentOutfit.tags[lang].map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium bg-ivory border border-blush px-2 py-0.5 rounded-full text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleHeroWhatsApp(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon hover:text-maroon-rich underline underline-offset-4"
                    >
                      <span>{copy.hero.bookLook}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Interactive 3D Scroll-Morphing Garment Stage */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            {/* Top micro-badge explaining 3D scroll interaction */}
            <div className="mb-1.5 sm:mb-2 inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-gold/40 rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-maroon shadow-sm">
              <Move3d className="w-3.5 h-3.5 text-gold-dark" />
              <span>{copy.hero.scrollBadge}</span>
            </div>

            {/* 3D Perspective Stage scaled cleanly across phones, 768p laptops & desktops */}
            <div className="relative h-[36vh] min-h-[245px] max-h-[340px] lg:h-[min(56vh,470px)] lg:max-h-none aspect-[3/3.7] flex items-center justify-center preserve-3d">
              {/* Soft golden studio halo behind 3D portrait */}
              <div
                className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-55 transition-colors duration-700"
                style={{
                  background: `radial-gradient(circle, ${currentOutfit.ringColor}66 0%, ${currentOutfit.accent}22 55%, transparent 75%)`,
                }}
              />

              {/* Render all 4 3D Outfit Portraits continuously positioned by scroll */}
              {OUTFITS_3D.map((outfit, idx) => {
                const style3d = getOutfit3DStyle(idx, OUTFITS_3D.length, progressValue, pointer);
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={outfit.id}
                    style={style3d}
                    className="absolute inset-0 flex items-center justify-center transition-[filter] duration-150 ease-out will-change-transform"
                  >
                    <div
                      className={`relative w-full h-full rounded-[34px] overflow-hidden border-2 bg-champagne shadow-[0_28px_60px_-15px_rgba(70,11,27,0.35)] ${
                        isCurrent ? 'border-gold/70' : 'border-white/50'
                      }`}
                    >
                      <img
                        src={outfit.image}
                        alt={outfit.title[lang]}
                        className="w-full h-full object-cover object-top select-none"
                        draggable={false}
                      />

                      {/* Silk gradient vignette for seamless luxury integration */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/45 via-transparent to-ivory/10" />

                      {/* Silk shimmer sweep on garment change */}
                      {isCurrent && (
                        <div
                          key={sweepKey}
                          className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-silk-sweep"
                        />
                      )}

                      {/* Floating bottom garment label on 3D frame */}
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between bg-white/85 backdrop-blur-md rounded-2xl px-3.5 py-2 border border-gold/30 shadow-sm">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                            Shaurya 3D Look #{outfit.step}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-maroon truncate">
                            {outfit.title[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleHeroWhatsApp(true)}
                          className="shrink-0 w-8 h-8 rounded-full bg-maroon text-white flex items-center justify-center hover:scale-105 transition"
                          title={copy.hero.bookLook}
                        >
                          <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Script tagline matching UI mockup */}
              <div className="pointer-events-none hidden sm:block absolute -right-8 lg:-right-12 top-[58%] z-30 -rotate-3">
                <p className="font-script text-3xl lg:text-4xl text-maroon drop-shadow-[0_2px_10px_rgba(255,255,255,0.95)]">
                  {copy.hero.scriptTag}
                </p>
              </div>
            </div>

            {/* Interactive Outfit Switcher Dots + Progress Bar */}
            <div className="mt-4 flex items-center gap-2 bg-white/85 backdrop-blur-md border border-blush rounded-full px-3 py-1.5 shadow-card">
              {OUTFITS_3D.map((outfit, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={outfit.id}
                    type="button"
                    onClick={() => jumpToOutfit(idx)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                      active
                        ? 'bg-maroon text-white shadow-sm scale-105'
                        : 'text-ink-muted hover:text-maroon hover:bg-champagne'
                    }`}
                  >
                    <span>{outfit.step}</span>
                    {active && (
                      <span className="hidden sm:inline max-w-[110px] truncate font-medium">
                        {outfit.title.en.split(' ')[0]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator matching UI mockup */}
        <div className="relative z-20 pb-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('services')}
            className="inline-flex items-center gap-2 bg-maroon-deep/90 hover:bg-maroon text-ivory/95 text-xs font-medium px-4 py-1.5 rounded-full shadow-md transition animate-float-gentle"
          >
            <span className="w-4 h-6 rounded-full border border-ivory/60 flex items-start justify-center p-1">
              <span className="w-1 h-1.5 rounded-full bg-gold-light animate-bounce" />
            </span>
            <span>{copy.hero.scrollHint}</span>
            <ArrowDown className="w-3.5 h-3.5 text-gold-light" />
          </button>
        </div>
      </div>
    </section>
  );
}
