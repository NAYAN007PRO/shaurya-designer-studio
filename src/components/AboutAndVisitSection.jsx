import React, { useState } from 'react';
import { MapPin, Clock, ArrowRight, CheckCircle2, X, ShoppingBag, Navigation } from 'lucide-react';
import { GOOGLE_MAPS_SHARE_URL, GOOGLE_MAPS_EMBED_URL, openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

export default function AboutAndVisitSection({ lang, copy }) {
  const [mapMode, setMapMode] = useState('custom'); // 'custom' matches UI mockup, 'live' shows Google Maps embed
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  return (
    <section className="relative py-12 sm:py-16 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: Boutique Interior & About Us */}
        <div id="about" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          {/* Boutique Interior Image Card matching mockup */}
          <div className="sm:col-span-6 relative rounded-[26px] overflow-hidden shadow-boutique border border-gold/30 h-64 sm:h-72 group">
            <img
              src={`${import.meta.env.BASE_URL}images/boutique-interior.jpg`}
              alt="Shaurya Designer Studio Visnagar Interior"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/60 via-transparent to-transparent" />
            {/* Studio Wall/Plaque Overlay */}
            <div className="absolute top-4 right-4 bg-white/85 backdrop-blur-md border border-gold/40 rounded-xl px-3 py-1.5 shadow-sm text-right">
              <p className="font-serif text-sm font-bold text-maroon leading-none">Shaurya</p>
              <p className="text-[10px] font-medium tracking-wider uppercase text-ink-muted">
                Designer Studio
              </p>
            </div>
            <div className="absolute bottom-3 left-3 bg-maroon/90 text-white text-[11px] font-medium px-3 py-1 rounded-full">
              Visnagar • Est. Bespoke Atelier
            </div>
          </div>

          {/* About Text */}
          <div className="sm:col-span-6 space-y-3.5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-maroon/80">
              <span className="w-4 h-[1.5px] bg-maroon/60" />
              <span>{copy.about.eyebrow}</span>
            </div>
            <h2 className="font-gujarati text-2xl sm:text-[1.7rem] font-semibold text-maroon leading-[1.45] tracking-normal">
              {copy.about.heading}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {copy.about.description}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setAboutModalOpen(true)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-deep hover:from-maroon-rich hover:to-maroon text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-card hover:shadow-boutique transition-all"
              >
                <span>{copy.about.learnMore}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Visit Us & Interactive Shop Map Card */}
        <div
          id="visit"
          className="lg:col-span-6 rounded-[28px] bg-gradient-to-br from-champagne/90 via-ivory to-blush/50 border border-gold/35 shadow-boutique p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Side: Address, Timings & Google Maps Button */}
          <div className="sm:col-span-6 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <h2 className="font-gujarati text-2xl sm:text-[1.7rem] font-bold text-maroon">
                {copy.visit.heading}
              </h2>

              <div className="flex items-start gap-2.5 text-sm text-ink">
                <MapPin className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
                <p className="font-medium leading-relaxed whitespace-pre-line">
                  {copy.visit.address}
                </p>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-ink font-semibold">
                <Clock className="w-5 h-5 text-maroon shrink-0" />
                <span>{copy.visit.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-maroon hover:text-white text-maroon border border-maroon/25 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition-all"
              >
                <span>{copy.visit.openMaps}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Boutique Shop Map matching UI mockup */}
          <div className="sm:col-span-6 relative rounded-[22px] overflow-hidden border border-gold/40 bg-[#F7F1E9] min-h-[245px] flex flex-col justify-between shadow-inner">
            {/* Map Mode Switcher (Custom UI Map vs Live Google Map) */}
            <div className="absolute top-2.5 left-2.5 z-20 flex items-center bg-white/95 backdrop-blur-sm border border-blush rounded-full p-0.5 shadow-sm text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setMapMode('custom')}
                className={`px-2.5 py-1 rounded-full transition ${
                  mapMode === 'custom' ? 'bg-maroon text-white' : 'text-ink-muted hover:text-maroon'
                }`}
              >
                {copy.visit.mapTabCustom}
              </button>
              <button
                type="button"
                onClick={() => setMapMode('live')}
                className={`px-2.5 py-1 rounded-full transition ${
                  mapMode === 'live' ? 'bg-maroon text-white' : 'text-ink-muted hover:text-maroon'
                }`}
              >
                {copy.visit.mapTabLive}
              </button>
            </div>

            {mapMode === 'custom' ? (
              <div className="relative w-full h-full min-h-[245px] overflow-hidden select-none">
                {/* Stylized Visnagar Street Map matching the exact UI mockup aesthetic */}
                <svg viewBox="0 0 320 260" className="w-full h-full object-cover" aria-label="Shaurya Designer Studio Shop Map">
                  <rect width="320" height="260" fill="#F5EFE7" />
                  {/* City blocks */}
                  <rect x="14" y="16" width="84" height="58" rx="8" fill="#EAE0D4" />
                  <rect x="116" y="16" width="90" height="58" rx="8" fill="#EFE6DA" />
                  <rect x="224" y="16" width="82" height="58" rx="8" fill="#E8DED1" />
                  <rect x="14" y="92" width="84" height="72" rx="8" fill="#EFE6DA" />
                  <rect x="116" y="92" width="90" height="72" rx="8" fill="#E6DACB" />
                  <rect x="224" y="92" width="82" height="72" rx="8" fill="#EFE6DA" />
                  <rect x="14" y="182" width="95" height="62" rx="8" fill="#E8DED1" />
                  <rect x="128" y="182" width="178" height="62" rx="8" fill="#EAE0D4" />

                  {/* Roads */}
                  <path d="M0 83 H320" stroke="#FFFFFF" strokeWidth="11" />
                  <path d="M0 173 H320" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M107 0 V260" stroke="#FFFFFF" strokeWidth="11" />
                  <path d="M215 0 V260" stroke="#FFFFFF" strokeWidth="9" />
                  <path d="M0 248 L120 173" stroke="#FFFFFF" strokeWidth="8" />

                  {/* Kada Circle Roundabout */}
                  <circle cx="107" cy="173" r="14" fill="#FFFFFF" stroke="#D4B596" strokeWidth="2.5" />
                  <circle cx="107" cy="173" r="6" fill="#C79A6B" fillOpacity="0.65" />
                  <text x="58" y="193" fontSize="8.5" fontWeight="700" fill="#7D5C65">
                    Kada Circle
                  </text>

                  {/* Road labels */}
                  <text x="140" y="86" fontSize="7.5" fontWeight="600" fill="#9A7E85">
                    Heritage Arcade Rd
                  </text>
                  <text x="155" y="176" fontSize="7.5" fontWeight="600" fill="#9A7E85">
                    Visnagar - 384315
                  </text>
                </svg>

                {/* Pulsing Location Pin: Shaurya Designer Studio */}
                <a
                  href={GOOGLE_MAPS_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-[46%] top-[34%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 group cursor-pointer z-10"
                >
                  <span className="relative flex items-center justify-center">
                    <span className="absolute w-8 h-8 rounded-full bg-red-500/30 animate-ping" />
                    <span className="relative w-7 h-7 rounded-full bg-gradient-to-b from-red-600 to-maroon text-white flex items-center justify-center shadow-lg border-2 border-white">
                      <MapPin className="w-4 h-4" />
                    </span>
                  </span>
                  <div className="bg-white/95 backdrop-blur-sm border border-maroon/20 rounded-xl px-2.5 py-1 shadow-md group-hover:scale-105 transition">
                    <p className="text-[11px] font-bold text-maroon leading-tight">
                      Shaurya Designer
                    </p>
                    <p className="text-[10px] font-semibold text-ink-muted leading-tight">
                      Studio • Shop 125
                    </p>
                  </div>
                </a>

                {/* Blue Landmark Badge: 9 Mart Mall (matches mockup) */}
                <div className="absolute right-3 bottom-14 bg-sky-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-white/80">
                  <ShoppingBag className="w-3 h-3" />
                  <span>9 Mart Mall</span>
                </div>
              </div>
            ) : (
              <iframe
                title="Shaurya Designer Studio Google Map"
                src={GOOGLE_MAPS_EMBED_URL}
                className="w-full h-full min-h-[245px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}

            {/* Bottom Get Directions Overlay CTA matching mockup */}
            <div className="absolute bottom-2.5 inset-x-2.5 z-20 flex justify-center pointer-events-none">
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-deep hover:from-maroon-rich hover:to-maroon text-white text-xs font-semibold px-4 py-2 rounded-full shadow-boutique transition hover:scale-[1.03]"
              >
                <Navigation className="w-3.5 h-3.5 text-gold-light" />
                <span>{copy.visit.getDirections}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* About Story Modal */}
      {aboutModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-maroon-deep/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAboutModalOpen(false)}
        >
          <div
            className="bg-ivory rounded-[28px] max-w-lg w-full p-6 sm:p-7 border border-gold/40 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  {copy.about.eyebrow}
                </p>
                <h3 className="font-serif text-2xl font-bold text-maroon mt-1">
                  {copy.about.modalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAboutModalOpen(false)}
                className="p-2 rounded-full bg-champagne text-maroon hover:bg-maroon hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed">{copy.about.description}</p>

            <ul className="space-y-2.5 pt-1">
              {copy.about.modalBullets.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    lang === 'gu'
                      ? 'નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મારે સ્ટુડિયો એપોઇન્ટમેન્ટ / માપ માટે મુલાકાત લેવી છે.'
                      : lang === 'hi'
                      ? 'नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे बुटीक विज़िट और नाप के लिए अपॉइंटमेंट चाहिए।'
                      : 'Hello Shaurya Designer Studio! I would like to book a studio fitting consultation.'
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 bg-maroon text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-card"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
                <span>{copy.hero.ctaWhatsapp}</span>
              </button>
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-white border border-maroon/25 text-maroon font-semibold text-sm px-4 py-2.5 rounded-full"
              >
                <MapPin className="w-4 h-4" />
                <span>Maps</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
