import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, X, Sparkles, Maximize2 } from 'lucide-react';
import { CREATIONS_GALLERY } from '../data/translations';
import { WhatsAppIcon } from './Icons';
import { openWhatsApp } from '../utils/whatsapp';

export default function OurWorkCarousel({ lang, copy }) {
  const trackRef = useRef(null);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activePiece, setActivePiece] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);
  const [modalTilt, setModalTilt] = useState({ x: 0, y: 0 });

  const filteredItems =
    selectedFilter === 'all'
      ? CREATIONS_GALLERY
      : CREATIONS_GALLERY.filter((item) => item.category === selectedFilter);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(320, el.clientWidth * 0.75);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handlePieceWhatsApp = (piece) => {
    const name = piece.title[lang];
    const msg =
      lang === 'gu'
        ? `નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મને તમારું કામ "${name}" ખૂબ પસંદ આવ્યું. મારે આ પ્રકારની ડિઝાઈન બનાવડાવવી છે.`
        : lang === 'hi'
        ? `नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे आपका काम "${name}" बहुत पसंद आया। मुझे ऐसी ही डिज़ाइन बनवानी है।`
        : `Hello Shaurya Designer Studio! I loved your "${name}" creation and would like to order a similar custom design.`;
    openWhatsApp(msg);
  };

  return (
    <section id="work" className="relative py-14 sm:py-20 bg-gradient-to-b from-ivory via-champagne/40 to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Column matching UI mockup */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-maroon/80">
              {copy.work.eyebrow}
            </p>
            <h2 className="font-gujarati text-3xl sm:text-4xl font-semibold text-maroon leading-[1.42] tracking-normal whitespace-pre-line">
              {copy.work.heading}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {copy.work.description}
            </p>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {Object.entries(copy.work.filters).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedFilter(key)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    selectedFilter === key
                      ? 'bg-maroon text-white shadow-sm'
                      : 'bg-white/80 text-ink-muted border border-blush hover:border-maroon/30 hover:text-maroon'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowAllModal(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-maroon hover:text-white text-maroon border border-maroon/30 font-semibold text-sm px-5 py-2.5 rounded-full shadow-card transition-all"
              >
                <span>{copy.work.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Carousel Column */}
          <div className="lg:col-span-8 relative">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous creations"
              className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-maroon hover:text-white text-maroon border border-blush shadow-boutique items-center justify-center transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Scrollable Cards */}
            <div
              ref={trackRef}
              className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-2 px-1"
            >
              {filteredItems.map((piece) => (
                <article
                  key={piece.id}
                  onClick={() => setActivePiece(piece)}
                  className="group cursor-pointer snap-start shrink-0 w-[230px] sm:w-[225px] md:w-[235px] rounded-[24px] overflow-hidden bg-white border border-gold/30 shadow-card hover:shadow-boutique hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-72 sm:h-80 overflow-hidden bg-champagne">
                    <img
                      src={piece.image}
                      alt={piece.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/80 via-maroon-deep/10 to-transparent" />

                    {/* Studio / Category Badge */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-maroon text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      <Sparkles className="w-2.5 h-2.5 text-gold-dark" />
                      {piece.badge[lang]}
                    </span>

                    <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/35 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>

                    <div className="absolute bottom-3 inset-x-3 text-white">
                      <h3 className="font-gujarati text-sm font-bold leading-snug line-clamp-1">
                        {piece.title[lang]}
                      </h3>
                      <p className="text-[11px] text-white/85 line-clamp-2 mt-0.5 leading-tight">
                        {piece.caption[lang]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next creations"
              className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-maroon hover:text-white text-maroon border border-blush shadow-boutique items-center justify-center transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 3D Quick-Inspect Lightbox Modal */}
      {activePiece && (
        <div
          className="fixed inset-0 z-50 bg-maroon-deep/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePiece(null)}
        >
          <div
            className="bg-ivory rounded-[30px] max-w-2xl w-full overflow-hidden shadow-2xl border border-gold/40 grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Interactive 3D Tilting Image Pane */}
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width - 0.5) * 18;
                const y = ((e.clientY - r.top) / r.height - 0.5) * -18;
                setModalTilt({ x, y });
              }}
              onMouseLeave={() => setModalTilt({ x: 0, y: 0 })}
              className="relative bg-champagne p-5 flex items-center justify-center"
            >
              <div
                style={{
                  transform: `perspective(900px) rotateY(${modalTilt.x}deg) rotateX(${modalTilt.y}deg)`,
                }}
                className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden shadow-boutique border border-gold/40 transition-transform duration-150 ease-out"
              >
                <img
                  src={activePiece.image}
                  alt={activePiece.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-7 left-7 bg-white/90 text-[10px] font-bold text-maroon px-2.5 py-1 rounded-full shadow">
                3D Tilt Preview
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                    {activePiece.badge[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePiece(null)}
                    className="p-1.5 rounded-full bg-champagne text-maroon hover:bg-maroon hover:text-white transition"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-serif text-2xl font-bold text-maroon mt-3">
                  {activePiece.title[lang]}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {activePiece.caption[lang]}
                </p>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handlePieceWhatsApp(activePiece)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-maroon to-maroon-deep text-white font-semibold text-sm px-5 py-3 rounded-full shadow-boutique hover:opacity-95 transition"
                >
                  <WhatsAppIcon className="w-5 h-5 text-emerald-300" />
                  <span>{copy.work.inquirePiece}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Portfolio Gallery Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 bg-maroon-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="bg-ivory rounded-[30px] max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-gold/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-blush flex items-center justify-between bg-white/80">
              <div>
                <h3 className="font-serif text-2xl font-bold text-maroon">
                  Shaurya Designer Studio — {copy.work.eyebrow}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="p-2 rounded-full bg-champagne text-maroon hover:bg-maroon hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CREATIONS_GALLERY.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setShowAllModal(false);
                    setActivePiece(item);
                  }}
                  className="cursor-pointer rounded-2xl overflow-hidden bg-white border border-blush shadow-card hover:shadow-boutique transition"
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <span className="text-[10px] font-bold uppercase text-gold-dark">
                      {item.badge[lang]}
                    </span>
                    <h4 className="font-bold text-maroon mt-0.5">{item.title[lang]}</h4>
                    <p className="text-xs text-ink-muted mt-1">{item.caption[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
