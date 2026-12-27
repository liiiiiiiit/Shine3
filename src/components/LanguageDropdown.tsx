import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import type { Lang } from '../utils/booking';

interface LanguageDropdownProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  align?: 'left' | 'right';
}

const LANGUAGES: { code: Lang; label: string; short: string; aria: string }[] = [
  { code: 'hy', label: 'Հայերեն', short: 'HY', aria: 'Switch language to Armenian' },
  { code: 'ru', label: 'Русский', short: 'RU', aria: 'Switch language to Russian' },
  { code: 'en', label: 'English', short: 'EN', aria: 'Switch language to English' },
];

export function LanguageDropdown({ lang, onLangChange, align = 'right' }: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLang = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: Lang) => {
    onLangChange(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${activeLang.label}`}
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-[13px] font-medium text-[#181B15] bg-white border border-[#DFE1D7] rounded-md hover:border-[#4B5836]/60 hover:bg-[#F3F5EF] transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
      >
        <Globe className="w-4 h-4 text-[#4B5836] shrink-0" aria-hidden="true" />
        <span className="sm:hidden">{activeLang.short}</span>
        <span className="hidden sm:inline">{activeLang.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#666C5F] transition-transform duration-150 ease-settle shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language options"
          className={`absolute ${
            align === 'left' ? 'left-0' : 'right-0'
          } mt-2 w-44 py-1.5 bg-white border border-[#DFE1D7] rounded-lg shadow-[0_12px_32px_-8px_rgba(24,27,21,0.16)] z-50`}
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang;
            return (
              <li key={item.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  aria-label={item.aria}
                  className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-[13px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F3F5EF] text-[#181B15] font-semibold'
                      : 'text-[#4A5043] hover:bg-[#F8F8F5] hover:text-[#181B15] font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium text-[#666C5F] w-5 text-left">
                      {item.short}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-[#4B5836] shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
