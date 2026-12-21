import {ArrowDownRight} from 'lucide-react';
import {ASSETS, HOUSE_PILLARS} from '../data/houseData';
import {ImageFrame} from './ImageFrame';

interface HeroSectionProps {
  onSubmitPortfolio: () => void;
  onDirectMessage: () => void;
}

export function HeroSection({onSubmitPortfolio, onDirectMessage}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative border-b border-[rgba(242,240,234,0.1)]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-8 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: serene editorial typography */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-4 animate-quiet-in">
            <div>
              <p className="text-[0.8125rem] tracking-[0.04em] text-[#c9b896] mb-4 md:mb-6">
                Independent Film &amp; Experimental Theater
              </p>

              <h1 className="font-display font-light text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.015em] text-[#f2f0ea] text-balance max-w-[14ch]">
                Cinema shaped in the quiet hours.
              </h1>

              <p className="mt-5 md:mt-7 max-w-[44ch] text-[0.95rem] md:text-[0.975rem] leading-[1.68] md:leading-[1.72] text-[#b8b4aa]">
                Silent Productions is an independent film and theater house dedicated
                to emerging directors, experimental visual language, and enduring
                craft. Our doors are open for pitch decks, portfolios, and direct
                representation inquiries.
              </p>
            </div>

            <div className="mt-7 md:mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onSubmitPortfolio}
                className="inline-flex items-center justify-center gap-2 bg-[#f2f0ea] px-5 py-3 md:px-6 text-[0.875rem] font-medium text-[#09090b] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#dfd2b6] cursor-pointer"
              >
                Submit a Pitch Deck
                <ArrowDownRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDirectMessage}
                className="py-2 text-[0.875rem] text-[#f2f0ea] border-b border-[rgba(242,240,234,0.3)] hover:border-[#c9b896] hover:text-[#c9b896] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                Send a direct message
              </button>
            </div>
          </div>

          {/* Right column: atmospheric 35mm cinema still at matched height */}
          <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[380px] lg:min-h-[500px]">
            <ImageFrame
              src={ASSETS.heroCinema}
              alt="A lone filmmaker standing beside a 35mm cinema camera in a dark theater hall beneath a diagonal beam of warm projector light."
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
              className="w-full h-full"
              imgClassName="opacity-95"
              fallbackTitle="Silent Productions"
              priority
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/55 via-transparent to-[#09090b]/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-[rgba(242,240,234,0.08)]"
            />
          </div>
        </div>

        {/* Full-width quiet pillar strip below split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[rgba(242,240,234,0.1)] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HOUSE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[0.75rem] tabular-nums text-[#c9b896]">
                  {pillar.index}.
                </span>
                <span className="text-[0.9rem] font-medium text-[#f2f0ea]">
                  {pillar.label}
                </span>
              </div>
              <p className="pl-7 text-[0.8125rem] text-[#918d84]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
