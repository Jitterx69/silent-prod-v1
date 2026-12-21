import {ASSETS, ETHOS_DISCIPLINES} from '../data/houseData';
import {ImageFrame} from './ImageFrame';

export function EthosSection() {
  return (
    <section id="ethos" className="scroll-mt-16 border-b border-[rgba(242,240,234,0.1)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[0.8125rem] tracking-[0.04em] text-[#918d84]">
              01 · House Ethos
            </p>
            <h2 className="font-display font-light text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.08] tracking-[-0.01em] text-[#f2f0ea] text-balance">
              Restraint, risk, and singular voices.
            </h2>
            <p className="max-w-[46ch] text-[0.95rem] leading-[1.75] text-[#b8b4aa]">
              We exist for work that cannot sit comfortably inside an algorithm.
              From first-time directors bringing an unfinished treatment to seasoned
              cinematographers seeking unhurried frames, Silent Productions pairs
              quiet production discipline with artistic autonomy.
            </p>
            <p className="max-w-[46ch] text-[0.95rem] leading-[1.75] text-[#b8b4aa]">
              Whether lit on a black-box stage or exposed on celluloid at dusk,
              every commission begins with a direct conversation—not a gatekept
              committee.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ImageFrame
              src={ASSETS.ethosStage}
              alt="An empty experimental black-box theater stage lit by a single warm tungsten spotlight over dark timber floorboards."
              aspectClass="aspect-[4/3]"
              className="w-full"
              fallbackTitle="Experimental Stage"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#918d84]">
              <span>Stage Study — Black-Box Acoustics &amp; Tungsten Light</span>
              <span aria-hidden="true">Film &amp; Live Performance</span>
            </div>
          </div>
        </div>

        {/* Clean hairline-separated discipline rows */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[rgba(242,240,234,0.1)]">
          {ETHOS_DISCIPLINES.map((item) => (
            <div
              key={item.index}
              className="py-8 md:pr-8 border-b border-[rgba(242,240,234,0.1)] flex flex-col gap-3"
            >
              <span className="font-mono text-[0.75rem] tabular-nums text-[#c9b896]">
                {item.index}.
              </span>
              <h3 className="font-display text-[1.45rem] font-normal text-[#f2f0ea] leading-snug">
                {item.title}
              </h3>
              <p className="text-[0.875rem] leading-[1.68] text-[#918d84]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
