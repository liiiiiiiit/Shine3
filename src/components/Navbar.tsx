import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SiteContent } from '../data/content';
import type { Lang } from '../utils/booking';
import { BRAND_CONTACT } from '../utils/booking';

interface NavbarProps {
  content: SiteContent['nav'];
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onBookClick: () => void;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'hy', label: 'ՀՅ' },
  { code: 'ru', label: 'РУ' },
  { code: 'en', label: 'EN' },
];

export function Navbar({ content, lang, onLangChange, onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#services', label: content.services },
    { href: '#pricing', label: content.pricing },
    { href: '#process', label: content.process },
    { href: '#standards', label: content.about },
    { href: '#contact', label: content.contact },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F5]/95 backdrop-blur-md border-b border-[#DFE1D7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-[26px] font-semibold tracking-tight leading-none text-[#181B15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B5836]"
        >
          Shine Cleaning
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#4A5043]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#181B15] transition-colors duration-150 ease-settle after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#4B5836] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B5836]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBook}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-white bg-[#4B5836] rounded-md hover:bg-[#3D482D] transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
          >
            {content.cta}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? content.closeMenuLabel : content.menuLabel}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DFE1D7] text-[#181B15] hover:bg-[#F0F1EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down navigation drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#F8F8F5] border-t border-[#DFE1D7] px-5 py-5">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#DFE1D7]/70">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3.5 text-[15px] font-medium text-[#181B15] hover:text-[#4B5836] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 pt-4 border-t border-[#DFE1D7] flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[#F0F1EA]" role="group" aria-label="Language">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onLangChange(l.code)}
                  aria-pressed={lang === l.code}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    lang === l.code
                      ? 'bg-white text-[#181B15] shadow-xs'
                      : 'text-[#666C5F] hover:text-[#181B15]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a
              href={BRAND_CONTACT.phoneHref}
              className="text-sm font-medium text-[#4B5836] tabular-nums whitespace-nowrap"
            >
              {BRAND_CONTACT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={handleBook}
            className="mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-[#4B5836] rounded-md hover:bg-[#3D482D] transition-colors cursor-pointer"
          >
            {content.cta}
          </button>
        </div>
      )}
    </header>
  );
}
