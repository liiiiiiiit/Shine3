import { ArrowRight } from 'lucide-react';
import type { SiteContent } from '../data/content';
import type { Lang } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface HeroProps {
  content: SiteContent['hero'];
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onEstimateClick: () => void;
  onPricingClick: () => void;
}

const LANGUAGES: { code: Lang; label: string; aria: string }[] = [
  { code: 'hy', label: 'Հայերեն', aria: 'Switch language to Armenian' },
  { code: 'ru', label: 'Русский', aria: 'Switch language to Russian' },
  { code: 'en', label: 'English', aria: 'Switch language to English' },
];

const HERO_IMAGE = '/src/assets/images/hero_shine_team_1798368586906.jpg';

export function Hero({ content, lang, onLangChange, onEstimateClick, onPricingClick }: HeroProps) {
  return (
    <section id="top" className="bg-[#F8F8F5] pt-8 pb-14 md:pt-12 md:pb-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Utility strip above hero split: location + language selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DFE1D7]">
          <p className="text-[13px] text-[#666C5F] tracking-wide">{content.eyebrow}</p>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-md bg-[#F0F1EA]"
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLangChange(item.code)}
                  aria-label={item.aria}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836] ${
                    active
                      ? 'bg-white text-[#181B15] shadow-xs'
                      : 'text-[#666C5F] hover:text-[#181B15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-column hero split */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h1
                className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.13] max-w-[18ch]"
                style={{ fontSize: 'clamp(2.05rem, 3.3vw, 3.15rem)' }}
              >
                {content.title}
              </h1>

              <p className="mt-6 text-[16px] leading-[1.68] text-[#4A5043] max-w-[48ch]">
                {content.subtitle}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onEstimateClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-medium text-white bg-[#4B5836] rounded-md hover:bg-[#3D482D] transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onPricingClick}
                className="inline-flex items-center py-2 text-[14px] font-medium text-[#181B15] border-b border-[#181B15]/40 hover:border-[#4B5836] hover:text-[#4B5836] transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B5836]"
              >
                {content.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative overflow-hidden rounded-lg bg-[#E9ECE2] aspect-[16/11] lg:aspect-auto lg:min-h-[430px]">
            <SafeImage
              src={HERO_IMAGE}
              alt={content.imageAlt}
              fallbackTitle="Shine Cleaning"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141711]/80 via-[#141711]/30 to-transparent px-6 pt-14 pb-5">
              <p className="text-[13px] font-medium text-white/95 tracking-wide">
                {content.imageCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column unboxed trust strip below hero split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#DFE1D7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.highlights.map((item, idx) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-[12px] text-[#666C5F] tabular-nums">0{idx + 1}.</p>
              <h2 className="text-[15px] font-semibold text-[#181B15] tracking-tight">
                {item.label}
              </h2>
              <p className="text-[13px] leading-relaxed text-[#666C5F]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
