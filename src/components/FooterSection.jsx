import React, { useState } from 'react';
import { Phone, User, Mail, ChevronDown, ArrowRight, Instagram, Youtube, Facebook, MapPin, X, MessageCircle } from 'lucide-react';
import { DressLogoIcon, WhatsAppIcon, BotanicalCorner } from './Icons';
import {
  STUDIO_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_DISPLAY,
  GOOGLE_MAPS_SHARE_URL,
  openWhatsApp,
} from '../utils/whatsapp';
import { SERVICES_DATA } from '../data/translations';

export default function FooterSection({ lang, copy }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requirement, setRequirement] = useState('');
  const [formStatus, setFormStatus] = useState(null); // { type: 'error' | 'success', text }
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormStatus({ type: 'error', text: copy.footer.errRequired });
      return;
    }

    const reqText = requirement || SERVICES_DATA[0].title[lang];
    const message =
      lang === 'gu'
        ? `નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો!\nનામ: ${name.trim()}\nમોબાઈલ: ${phone.trim()}\nજરૂરિયાત: ${reqText}\nકૃપા કરીને સંપર્ક કરશો.`
        : lang === 'hi'
          ? `नमस्ते शौर्य डिज़ाइनर स्टूडियो!\nनाम: ${name.trim()}\nमोबाइल: ${phone.trim()}\nआवश्यकता: ${reqText}\nकृपया संपर्क करें।`
          : `Hello Shaurya Designer Studio!\nName: ${name.trim()}\nMobile: ${phone.trim()}\nRequirement: ${reqText}\nPlease reach out regarding my stitching inquiry.`;

    setFormStatus(null);
    openWhatsApp(message);
  };

  const handleAssistantChat = (customPrompt) => {
    const msg =
      customPrompt ||
      (lang === 'gu'
        ? 'નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મને બ્લાઉઝ / ડ્રેસ સ્ટિચિંગ વિશે વાત કરવી છે.'
        : lang === 'hi'
          ? 'नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे ब्लाउज / ड्रेस स्टिचिंग के बारे में बात करनी है।'
          : 'Hi Shaurya Designer Studio! I would like to inquire about custom tailoring.');
    openWhatsApp(msg);
  };

  return (
    <footer className="relative overflow-hidden bg-ivory pt-6">
      {/* Deep Maroon Silk Wave Contact & Quick Inquiry Band matching mockup */}
      <div className="relative bg-gradient-to-br from-maroon-deep via-maroon to-[#3B0816] text-white pt-16 pb-12">
        {/* Flowing silk wave transition at top */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-10 sm:h-12"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,28 C1180,68 920,12 680,42 C440,70 210,16 0,44 Z"
            fill="#FBF5EF"
          />
        </svg>

        {/* Delicate glowing gold flourish */}
        <BotanicalCorner className="pointer-events-none absolute -bottom-6 right-8 w-44 opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Direct Phone & WhatsApp Availability */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-sm font-medium text-gold-light/95">
              {copy.footer.contactTitle}
            </p>
            <div className="flex flex-col space-y-1.5">
              <a
                href="tel:+919898926883"
                className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-white hover:text-gold-light transition"
              >
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-gold-light" />
                </span>
                <span>{STUDIO_PHONE_DISPLAY}</span>
              </a>
              <a
                href="tel:+919898713883"
                className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-white hover:text-gold-light transition"
              >
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-gold-light" />
                </span>
                <span>{STUDIO_SECONDARY_PHONE_DISPLAY}</span>
              </a>
            </div>
            <p className="text-xs text-white/75 pl-10">{copy.footer.whatsappAvail}</p>
          </div>

          {/* Center Column: Quick Inquiry Form (Name, Phone, Requirement -> WhatsApp) */}
          <div className="lg:col-span-6">
            <h3 className="font-gujarati text-lg font-bold text-white mb-3">
              {copy.footer.formTitle}
            </h3>

            <form onSubmit={handleInquirySubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="relative">
                  <User className="w-4 h-4 text-maroon/65 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.footer.namePlaceholder}
                    className="w-full rounded-xl bg-ivory text-ink placeholder:text-ink-muted/70 text-xs sm:text-sm pl-9 pr-3 py-2.5 border border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-maroon/65 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.footer.phonePlaceholder}
                    className="w-full rounded-xl bg-ivory text-ink placeholder:text-ink-muted/70 text-xs sm:text-sm pl-9 pr-3 py-2.5 border border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div className="relative">
                  <select
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="w-full appearance-none rounded-xl bg-ivory text-ink text-xs sm:text-sm pl-3 pr-8 py-2.5 border border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="">{copy.footer.reqPlaceholder}</option>
                    {SERVICES_DATA.map((svc) => (
                      <option key={svc.id} value={svc.title[lang]}>
                        {svc.title[lang]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-maroon/70 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  {formStatus && (
                    <p
                      className={`text-xs font-medium ${formStatus.type === 'error' ? 'text-amber-300' : 'text-emerald-300'
                        }`}
                    >
                      {formStatus.text}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-maroon-deep hover:bg-white hover:text-maroon text-white border border-gold/50 text-xs sm:text-sm font-semibold px-6 py-2 rounded-full shadow-md transition-all"
                >
                  <span>{copy.footer.submitBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Integrated WhatsApp Greeting Bubble Card matching UI mockup */}
          <div className="lg:col-span-3 flex justify-end">
            <div className="w-full max-w-xs bg-white text-ink rounded-[22px] p-4 shadow-2xl border border-gold/40 relative">
              <div className="flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <p className="text-xs font-medium text-ink leading-relaxed">
                  {copy.footer.assistantBubble}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleAssistantChat()}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold py-2.5 px-4 rounded-full shadow-md transition"
              >
                <span>{copy.footer.chatBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Brand Strip */}
      <div className="bg-ivory border-t border-blush py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex items-center gap-2.5">
            <DressLogoIcon className="w-7 h-7" />
            <div>
              <p className="font-serif text-sm font-bold text-maroon leading-none">
                Shaurya Designer Studio
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5">{copy.footer.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-maroon">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-1.5 rounded-full hover:bg-champagne transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-1.5 rounded-full hover:bg-champagne transition"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-1.5 rounded-full hover:bg-champagne transition"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={GOOGLE_MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps Location"
              className="p-1.5 rounded-full hover:bg-champagne transition"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center space-y-1.5">
            <p className="font-medium">{copy.footer.rights}</p>
            <div className="inline-flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
              <span>Developed by</span>
              <span className="inline-flex items-center bg-white border border-blush px-2.5 py-1 rounded-full shadow-sm">
                <img
                  src={`${import.meta.env.BASE_URL}images/grayfence-logo.png`}
                  alt="Grayfence Technologies"
                  className="w-24 sm:w-28 h-auto object-contain"
                />
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-maroon underline-offset-4 hover:underline"
            >
              {copy.footer.privacy}
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-maroon underline-offset-4 hover:underline"
            >
              {copy.footer.terms}
            </button>
          </div>
        </div>
      </div>

      {/* Persistent Floating WhatsApp Quick-Chat Widget */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {chatDrawerOpen && (
          <div className="w-72 rounded-2xl bg-white border border-gold/40 shadow-2xl overflow-hidden transition-all duration-200">
            <div className="bg-maroon text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <div>
                  <p className="text-xs font-bold leading-none">Shaurya Studio Support</p>
                  <p className="text-[10px] text-white/75 mt-0.5">
                    {STUDIO_PHONE_DISPLAY} • {STUDIO_SECONDARY_PHONE_DISPLAY}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatDrawerOpen(false)}
                className="p-1 rounded-full hover:bg-white/15"
                aria-label="Close WhatsApp widget"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-3.5 bg-ivory/70 space-y-2.5">
              <p className="text-xs text-ink bg-white p-2.5 rounded-xl border border-blush shadow-sm">
                {copy.footer.assistantBubble}
              </p>
              <div className="space-y-1.5">
                {SERVICES_DATA.slice(0, 3).map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() =>
                      handleAssistantChat(
                        `${svc.title[lang]} — ${copy.services.inquireAction}`
                      )
                    }
                    className="w-full text-left text-xs font-medium text-maroon bg-white hover:bg-champagne border border-gold/30 rounded-xl px-3 py-2 flex items-center justify-between transition"
                  >
                    <span>{svc.title[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleAssistantChat()}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold py-2.5 rounded-full shadow transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{copy.footer.chatBtn}</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatDrawerOpen((v) => !v)}
          aria-label="Open WhatsApp Chat"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] flex items-center justify-center hover:scale-105 transition-transform border-2 border-white"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </button>
      </div>

      {/* Privacy / Terms Info Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-maroon-deep/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-ivory rounded-2xl max-w-md w-full p-6 border border-gold/40 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-xl font-bold text-maroon">
                {legalModal === 'privacy' ? copy.footer.privacy : copy.footer.terms}
              </h4>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-full bg-champagne text-maroon"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {legalModal === 'privacy'
                ? 'Shaurya Designer Studio collects inquiry details (such as your name, mobile number, and garment preferences) solely to coordinate tailoring measurements, fittings, and order updates via WhatsApp or phone at Shop No. 125, Heritage Arcade, Visnagar.'
                : 'Custom stitching orders require accurate in-studio or confirmed measurements. Delivery timelines depend on embroidery complexity and festive season load; bridal orders include scheduled trial fittings prior to final handover.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
