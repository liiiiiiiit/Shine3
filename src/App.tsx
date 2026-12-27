import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { FaqAndContact } from './components/FaqAndContact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProcessAndPrinciples } from './components/ProcessAndPrinciples';
import { ServicesSection } from './components/ServicesSection';
import { SITE_CONTENT } from './data/content';
import type { BookingFormValues, BookingServiceKey, Lang } from './utils/booking';

const LANG_STORAGE_KEY = 'shine_lang';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'hy';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === 'hy' || stored === 'ru' || stored === 'en') return stored;
  return 'hy';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [formValues, setFormValues] = useState<BookingFormValues>({
    name: '',
    phone: '',
    service: 'home',
    date: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const content = SITE_CONTENT[lang];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyBooking = (serviceKey: BookingServiceKey, note?: string) => {
    setFormValues((prev) => ({
      ...prev,
      service: serviceKey,
      notes: note !== undefined ? note : prev.notes,
    }));
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#181B15]">
      <Navbar
        content={content.nav}
        lang={lang}
        onLangChange={setLang}
        onBookClick={() => scrollToSection('contact')}
      />
      <main>
        <Hero
          content={content.hero}
          lang={lang}
          onLangChange={setLang}
          onEstimateClick={() => scrollToSection('pricing')}
          onPricingClick={() => scrollToSection('services')}
        />
        <ServicesSection
          content={content.servicesSection}
          onBookService={(key, note) => handleApplyBooking(key, note)}
        />
        <PricingSection
          content={content.pricingSection}
          onApplyEstimate={(key, note) => handleApplyBooking(key, note)}
        />
        <ProcessAndPrinciples
          processContent={content.processSection}
          principlesContent={content.principlesSection}
        />
        <FaqAndContact
          faqContent={content.faqSection}
          contactContent={content.contactSection}
          lang={lang}
          formValues={formValues}
          onFormChange={setFormValues}
        />
      </main>
      <Footer content={content} lang={lang} onLangChange={setLang} />
    </div>
  );
}
