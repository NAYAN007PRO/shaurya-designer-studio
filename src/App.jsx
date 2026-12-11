import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero3DScrollShowcase from './components/Hero3DScrollShowcase';
import ServicesSection from './components/ServicesSection';
import OurWorkCarousel from './components/OurWorkCarousel';
import AboutAndVisitSection from './components/AboutAndVisitSection';
import GoogleReviewsSection from './components/GoogleReviewsSection';
import FooterSection from './components/FooterSection';
import { UI_COPY } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('gu');
  const copy = UI_COPY[lang] || UI_COPY.gu;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Navbar lang={lang} setLang={setLang} copy={copy} />
      <main className="flex-1 pt-[72px]">
        <Hero3DScrollShowcase lang={lang} copy={copy} />
        <ServicesSection lang={lang} copy={copy} />
        <OurWorkCarousel lang={lang} copy={copy} />
        <AboutAndVisitSection lang={lang} copy={copy} />
        <GoogleReviewsSection lang={lang} copy={copy} />
      </main>
      <FooterSection lang={lang} copy={copy} />
    </div>
  );
}
