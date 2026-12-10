import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BlouseIcon, DressIcon, ScissorsIcon, GownIcon } from './Icons';
import { SERVICES_DATA } from '../data/translations';
import { openWhatsApp } from '../utils/whatsapp';

const ICON_MAP = {
  blouse: BlouseIcon,
  dress: DressIcon,
  scissors: ScissorsIcon,
  gown: GownIcon,
};

export default function ServicesSection({ lang, copy }) {
  const handleServiceInquiry = (service) => {
    const title = service.title[lang];
    const msg =
      lang === 'gu'
        ? `નમસ્તે શૌર્ય ડિઝાઈનર સ્ટુડિયો! મને "${title}" સેવા માટે પૂછપરછ કરવી છે.`
        : lang === 'hi'
        ? `नमस्ते शौर्य डिज़ाइनर स्टूडियो! मुझे "${title}" सेवा के बारे में जानकारी चाहिए।`
        : `Hello Shaurya Designer Studio! I would like to book "${title}" tailoring service.`;
    openWhatsApp(msg);
  };

  return (
    <section id="services" className="relative py-16 sm:py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decorative Heading matching —— અમારી સેવાઓ —— */}
        <div className="flex items-center justify-center gap-4 mb-10 sm:mb-12">
          <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-r from-transparent to-maroon/40" />
          <h2 className="font-gujarati text-2xl sm:text-3xl font-bold text-maroon text-center leading-[1.45] tracking-[0.01em]">
            {copy.services.heading}
          </h2>
          <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-l from-transparent to-maroon/40" />
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon] || BlouseIcon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => handleServiceInquiry(service)}
                className="group cursor-pointer rounded-[26px] bg-gradient-to-b from-champagne/90 to-blush/55 border border-gold/25 shadow-card hover:shadow-boutique hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Top Photo */}
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title[lang]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-champagne via-transparent to-transparent opacity-80" />
                </div>

                {/* Overlapping Circular Icon + Card Content */}
                <div className="relative px-5 pb-5 pt-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-3 -mt-8 relative z-10 mb-2">
                      <div className="w-12 h-12 rounded-full bg-white border border-gold/40 shadow-md flex items-center justify-center text-maroon shrink-0 group-hover:bg-maroon group-hover:text-white transition-colors">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="pt-6">
                        <h3 className="font-gujarati text-lg font-bold text-ink group-hover:text-maroon transition-colors leading-snug">
                          {service.title[lang]}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-ink-muted/90 leading-relaxed pl-1 mt-1 line-clamp-2">
                      {service.details[lang]}
                    </p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-gold/20 flex items-center justify-between text-xs sm:text-sm font-semibold text-maroon">
                    <span>{service.subtitle[lang]}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
