import type { SiteContent } from '../data/content';
import { BRAND_CONTACT, type Lang } from '../utils/booking';

interface FooterProps {
  content: SiteContent;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'hy', label: 'ՀՅ' },
  { code: 'ru', label: 'РУ' },
  { code: 'en', label: 'EN' },
];

export function Footer({ content, lang, onLangChange }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B2116] text-[#CBD1C2]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-[32px] font-medium text-white tracking-tight leading-none"
            >
              Shine Cleaning
            </a>
            <p className="mt-4 text-[14px] leading-[1.68] text-[#B7C0AD] max-w-[40ch]">
              {content.footer.bio}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[13px] font-medium text-white mb-4">
              {content.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {content.servicesSection.items.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-white mb-4">
              {content.footer.connectTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="text-white font-medium tabular-nums hover:text-[#B7C2A3] transition-colors"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li className="pt-1 text-[13px] text-[#9EA892] tabular-nums">{content.hero.eyebrow}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#9EA892]">
          <p>
            © {year} Shine Cleaning. {content.footer.rights}
          </p>

          <div className="inline-flex items-center gap-4" role="group" aria-label="Footer language">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLangChange(l.code)}
                aria-pressed={lang === l.code}
                className={`cursor-pointer transition-colors ${
                  lang === l.code ? 'text-white font-medium underline underline-offset-4' : 'hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
