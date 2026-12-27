import type { SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface ProcessAndPrinciplesProps {
  processContent: SiteContent['processSection'];
  principlesContent: SiteContent['principlesSection'];
}

const WINDOWS_IMAGE = '/src/assets/images/service_windows_1798368587574.jpg';

export function ProcessAndPrinciples({
  processContent,
  principlesContent,
}: ProcessAndPrinciplesProps) {
  return (
    <>
      {/* Dark architectural band for Process rhythm */}
      <section id="process" className="scroll-mt-[72px] bg-[#1B2116] text-[#F4F5F0] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-white/15">
            <div className="lg:col-span-7">
              <p className="text-[13px] text-[#B7C2A3] font-medium mb-3">
                {processContent.kicker}
              </p>
              <h2
                className="font-display font-medium text-white tracking-[-0.02em] leading-[1.12]"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)' }}
              >
                {processContent.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#CBD1C2]">
                {processContent.subheading}
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {processContent.steps.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-display text-[42px] font-medium text-[#B7C2A3] leading-none tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-5 text-[18px] font-semibold text-white tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.68] text-[#CBD1C2]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Light principles band with architectural window photography */}
      <section id="standards" className="scroll-mt-[72px] bg-white border-b border-[#DFE1D7] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[13px] text-[#4B5836] font-medium mb-3">
                {principlesContent.kicker}
              </p>
              <h2
                className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.12]"
                style={{ fontSize: 'clamp(1.9rem, 3vw, 2.7rem)' }}
              >
                {principlesContent.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5043] max-w-[50ch]">
                {principlesContent.subheading}
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#DFE1D7] border-t border-[#DFE1D7]">
              {principlesContent.items.map((item, idx) => (
                <div key={item.title} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 sm:col-span-1 text-[12px] text-[#666C5F] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-[16px] font-semibold text-[#181B15]">{item.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[#4A5043]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative overflow-hidden rounded-lg bg-[#EAECE3] aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
            <SafeImage
              src={WINDOWS_IMAGE}
              alt={principlesContent.teamAlt}
              fallbackTitle="Shine Cleaning"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141711]/75 via-[#141711]/25 to-transparent px-6 pt-12 pb-5">
              <p className="text-[13px] font-medium text-white/95">
                {principlesContent.teamCaption}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
