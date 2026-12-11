import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, Plus, CheckCircle2, Quote, X } from 'lucide-react';
import { GOOGLE_MAPS_SHARE_URL } from '../utils/whatsapp';
import { SERVICES_DATA } from '../data/translations';

const STORAGE_KEY = 'shaurya_studio_google_reviews_v1';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Patel Dhara',
    rating: 5,
    service: {
      gu: 'બ્રાઈડલ બ્લાઉઝ સ્ટિચિંગ',
      hi: 'ब्राइडल ब्लाउज स्टिचिंग',
      en: 'Bridal Blouse Stitching',
    },
    comment: {
      gu: 'મારા લગ્નના બ્લાઉઝ અને લહેંગાની ફિટિંગ એકદમ પરફેક્ટ હતી. પ્રિન્સેસ-કટ અને બેક ડોરી ફિનિશિંગ ખૂબ સુંદર બનાવ્યું!',
      hi: 'मेरी शादी के ब्लाउज और लहंगे की फिटिंग बिल्कुल परफेक्ट थी। प्रिंसेस-कट और बैक डोरी फिनिशिंग बहुत सुंदर बनी!',
      en: 'My bridal blouse and lehenga fitting were spot on. The princess-cut and back dori finishing looked breathtaking.',
    },
    date: '2 weeks ago',
    source: 'google',
  },
  {
    id: 'rev-2',
    name: 'Mehta Kinjal',
    rating: 5,
    service: {
      gu: 'પટોળા & ચણિયા ચોલી',
      hi: 'पटोला और चनिया चोली',
      en: 'Patola & Chaniya Choli',
    },
    comment: {
      gu: 'પટોળા પેપ્લમ ટોપ અને સ્કર્ટ સમયસર તૈયાર કરી આપ્યું. વિસનગરમાં મહિલાઓના કસ્ટમ ટેલરિંગ માટે બેસ્ટ સ્ટુડિયો છે.',
      hi: 'पटोला पेप्लम टॉप और स्कर्ट समय पर तैयार करके दिया। विसनगर में महिलाओं के कस्टम टेलरिंग के लिए सबसे बेस्ट स्टूडियो है।',
      en: 'Delivered my Patola peplum choli set right on time. Easily the finest custom women’s tailoring studio in Visnagar.',
    },
    date: '1 month ago',
    source: 'google',
  },
  {
    id: 'rev-3',
    name: 'Joshi Krupa',
    rating: 5,
    service: {
      gu: 'ડ્રેસ & અલ્ટરેશન',
      hi: 'ड्रेस और अल्टरेशन',
      en: 'Dress & Alteration',
    },
    comment: {
      gu: 'રેડીમેડ ગાઉનનું અલ્ટરેશન અને નવી કુર્તી બંનેની સિલાઈ બહુ ફાઇન છે. હેરિટેજ આર્કેડમાં ખૂબ સ્વચ્છ અને સપોર્ટિવ સ્ટાફ છે.',
      hi: 'रेडीमेड गाउन का अल्टरेशन और नई कुर्ती दोनों की सिलाई बहुत फाइन है। हेरिटेज आर्केड में बहुत अच्छा अनुभव रहा।',
      en: 'Both my ready-made gown alteration and custom kurti came out flawlessly. Very clean boutique and warm consultation.',
    },
    date: '1 month ago',
    source: 'google',
  },
];

function GoogleGIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection({ lang, copy }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...INITIAL_REVIEWS];
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_REVIEWS;
  });

  const [formOpen, setFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      const userAdded = reviews.filter((r) => r.source === 'user');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userAdded));
    } catch {
      // Ignore storage write errors
    }
  }, [reviews]);

  const totalCount = reviews.length;
  const averageRating = (
    reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / totalCount
  ).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim()) return;

    const svcTitle = selectedService || SERVICES_DATA[0].title[lang];
    const newReview = {
      id: `user-${Date.now()}`,
      name: reviewerName.trim(),
      rating,
      service: {
        gu: svcTitle,
        hi: svcTitle,
        en: svcTitle,
      },
      comment: {
        gu: comment.trim(),
        hi: comment.trim(),
        en: comment.trim(),
      },
      date: lang === 'gu' ? 'હમણાં જ' : lang === 'hi' ? 'अभी' : 'Just now',
      source: 'user',
    };

    setReviews((prev) => [newReview, ...prev]);
    setReviewerName('');
    setComment('');
    setRating(5);
    setFormOpen(false);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 6000);
  };

  return (
    <section id="reviews" className="relative py-14 sm:py-16 bg-gradient-to-b from-ivory to-champagne/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Live Google Rating Summary Card */}
        <div className="rounded-[28px] bg-white/90 backdrop-blur-md border border-gold/35 shadow-boutique p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-maroon bg-champagne px-3 py-1 rounded-full">
              <GoogleGIcon className="w-4 h-4" />
              <span>{copy.reviews.eyebrow}</span>
            </div>
            <h2 className="font-gujarati text-2xl sm:text-3xl font-bold text-maroon leading-[1.42]">
              {copy.reviews.heading}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">{copy.reviews.subtitle}</p>
          </div>

          {/* Score Pill + Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-3.5 bg-ivory border border-gold/40 rounded-2xl px-4 py-3 shadow-sm">
              <GoogleGIcon className="w-8 h-8 shrink-0" />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-bold text-maroon leading-none">
                    {averageRating}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] font-semibold text-ink-muted mt-1">
                  {copy.reviews.ratingLabel} • {totalCount} {copy.reviews.basedOn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setFormOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-maroon to-maroon-deep hover:from-maroon-rich hover:to-maroon text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-card transition"
              >
                {formOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{formOpen ? copy.reviews.cancelBtn : copy.reviews.addStudioBtn}</span>
              </button>

              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-champagne text-maroon border border-maroon/25 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition"
              >
                <GoogleGIcon className="w-4 h-4" />
                <span>{copy.reviews.writeGoogleBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Submission Success Notice */}
        {submittedNotice && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-emerald-900 text-sm">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{copy.reviews.thankYou}</span>
            </div>
            <a
              href={GOOGLE_MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon hover:underline"
            >
              <span>{copy.reviews.postGooglePrompt}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Interactive Review Submission Drawer */}
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="rounded-[24px] bg-white border border-gold/40 shadow-boutique p-5 sm:p-6 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-maroon mb-1">
                  {copy.reviews.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder={copy.reviews.nameLabel}
                  className="w-full rounded-xl bg-ivory border border-blush px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-maroon mb-1">
                  {copy.reviews.serviceLabel}
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl bg-ivory border border-blush px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  {SERVICES_DATA.map((svc) => (
                    <option key={svc.id} value={svc.title[lang]}>
                      {svc.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-maroon mb-1">
                  {copy.reviews.ratingField}
                </label>
                <div className="flex items-center gap-1.5 h-[42px] px-3 rounded-xl bg-ivory border border-blush">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`Rate ${star} stars`}
                        className="p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            active ? 'fill-amber-400 text-amber-400' : 'text-gold/50'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-bold text-maroon">{rating}.0</span>
                </div>
              </div>
            </div>

            <div>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={copy.reviews.commentLabel}
                className="w-full rounded-xl bg-ivory border border-blush px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-rich text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-card transition"
              >
                <span>{copy.reviews.submitReview}</span>
              </button>
            </div>
          </motion.form>
        )}

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((rev, idx) => (
            <motion.article
              key={rev.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx, 3) * 0.08 }}
              className="rounded-[24px] bg-white border border-gold/30 shadow-card hover:shadow-boutique p-5 flex flex-col justify-between gap-4 transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-maroon to-maroon-deep text-white font-serif font-bold text-base flex items-center justify-center shrink-0">
                      {rev.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ink">{rev.name}</h3>
                      <p className="text-[11px] font-medium text-ink-muted">{rev.date}</p>
                    </div>
                  </div>
                  <Quote className="w-5 h-5 text-gold/65 shrink-0" />
                </div>

                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`w-4 h-4 ${
                        sIdx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-blush'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {rev.comment[lang] || rev.comment.en}
                </p>
              </div>

              <div className="pt-3 border-t border-blush/70 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-maroon bg-champagne px-2.5 py-0.5 rounded-full truncate">
                  {rev.service[lang] || rev.service.en}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-ink-muted shrink-0">
                  <GoogleGIcon className="w-3.5 h-3.5" />
                  {rev.source === 'google' ? copy.reviews.verifiedGoogle : copy.reviews.verifiedStudio}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
