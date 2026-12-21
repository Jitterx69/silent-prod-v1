import {ROSTER_DISCIPLINES} from '../data/houseData';

interface RosterSectionProps {
  onOpenMessage: () => void;
}

export function RosterSection({onOpenMessage}: RosterSectionProps) {
  return (
    <section id="roster" className="scroll-mt-16 border-b border-[rgba(242,240,234,0.1)] bg-[#0c0c0e]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] tracking-[0.04em] text-[#918d84] mb-4">
              03 · Contracts &amp; Representation
            </p>
            <h2 className="font-display font-light text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.08] tracking-[-0.01em] text-[#f2f0ea] text-balance">
              Signing craftspeople, performers, and crews.
            </h2>
            <p className="mt-5 max-w-[44ch] text-[0.95rem] leading-[1.72] text-[#b8b4aa]">
              We maintain an open line for independent artists as well as agents and
              managers representing emerging or established talent across cinema and
              theater.
            </p>
            <button
              type="button"
              onClick={onOpenMessage}
              className="mt-8 inline-block border-b border-[#c9b896]/70 pb-1 text-[0.875rem] text-[#c9b896] hover:text-[#dfd2b6] hover:border-[#dfd2b6] transition-colors cursor-pointer"
            >
              Message as an artist or manager
            </button>
          </div>

          <div className="lg:col-span-7 border-t border-[rgba(242,240,234,0.1)]">
            {ROSTER_DISCIPLINES.map((item, idx) => (
              <div
                key={item.role}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 border-b border-[rgba(242,240,234,0.1)]"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.75rem] tabular-nums text-[#918d84]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-[1.4rem] text-[#f2f0ea]">
                    {item.role}
                  </span>
                </div>
                <span className="text-[0.875rem] text-[#918d84] sm:text-right">
                  {item.focus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
