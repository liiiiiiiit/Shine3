import { ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '../data/content';
import type { BookingServiceKey } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  content: SiteContent['servicesSection'];
  onBookService: (serviceKey: BookingServiceKey, note?: string) => void;
}

export function ServicesSection({ content, onBookService }: ServicesSectionProps) {
  const featured = content.items.filter((item) => item.featured);
  const secondary = content.items.filter((item) => !item.featured);

  return (
    <section id="services" className="scroll-mt-[72px] bg-white border-t border-[#DFE1D7] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[#DFE1D7]">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-[#4B5836] font-medium mb-3">{content.kicker}</p>
            <h2
              className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)' }}
            >
              {content.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#4A5043]">{content.subheading}</p>
          </div>
        </div>

        {/* Asymmetric featured duo with high-fidelity photography */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {featured.map((service) => (
            <article key={service.id} className="group flex flex-col">
              <div className="overflow-hidden rounded-lg bg-[#F0F1EA] aspect-[4/3]">
                {service.image && (
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-settle group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="pt-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-4 text-[13px] text-[#666C5F]">
                  <span>
                    {service.number}. <span aria-hidden="true">·</span> {service.kicker}
                  </span>
                  <span className="font-medium text-[#181B15] tabular-nums whitespace-nowrap">
                    {service.priceLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[28px] leading-[1.18] font-medium text-[#181B15] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-[#4A5043]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 text-[14px] text-[#4A5043]">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#4B5836] shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <p className="mt-4 text-[13px] text-[#666C5F] leading-relaxed">{service.note}</p>
                )}

                <div className="mt-6 pt-5 border-t border-[#DFE1D7] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onBookService(service.bookingKey)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4B5836] hover:text-[#2B3422] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B5836]"
                  >
                    <span>{content.bookAction}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hairline-divided 2x2 grid for remaining services (no cloned shadowed boxes) */}
        <div className="mt-16 pt-4 border-t border-[#DFE1D7] grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          {secondary.map((service) => (
            <article
              key={service.id}
              className="py-8 border-b border-[#DFE1D7] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-[13px] text-[#666C5F]">
                  <span>
                    {service.number}. <span aria-hidden="true">·</span> {service.kicker}
                  </span>
                  <span className="font-medium text-[#181B15] tabular-nums whitespace-nowrap">
                    {service.priceLabel}
                  </span>
                </div>

                <h3 className="mt-3 text-[21px] font-semibold text-[#181B15] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4A5043]">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-[14px] text-[#4A5043]">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#4B5836] shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                {service.note ? (
                  <p className="text-[12px] text-[#666C5F] max-w-[38ch]">{service.note}</p>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => onBookService(service.bookingKey)}
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-[#4B5836] hover:text-[#2B3422] transition-colors shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B5836]"
                >
                  <span>{content.bookAction}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
