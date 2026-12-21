import {ArrowUpRight} from 'lucide-react';
import {OPEN_CALLS, type OpenCall} from '../data/houseData';
import {ImageFrame} from './ImageFrame';

interface OpenCallsSectionProps {
  onSelectCall: (call: OpenCall) => void;
}

function TheaterGeometricPlate() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/3] w-full overflow-hidden bg-[#101012] border border-[rgba(242,240,234,0.09)] flex items-center justify-center p-8"
    >
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full max-w-[300px] text-[#c9b896]"
        fill="none"
      >
        <defs>
          <radialGradient id="stageGlow" cx="50%" cy="18%" r="72%">
            <stop offset="0%" stopColor="#c9b896" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#c9b896" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#101012" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="360" height="270" fill="url(#stageGlow)" />
        <polygon
          points="180,18 54,230 306,230"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="180"
          cy="218"
          rx="112"
          ry="24"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <ellipse
          cx="180"
          cy="218"
          rx="62"
          ry="13"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <line
          x1="32"
          y1="230"
          x2="328"
          y2="230"
          stroke="rgba(242,240,234,0.22)"
          strokeWidth="1"
        />
        <circle cx="180" cy="18" r="3" fill="#c9b896" />
      </svg>
    </div>
  );
}

export function OpenCallsSection({onSelectCall}: OpenCallsSectionProps) {
  return (
    <section id="open-calls" className="scroll-mt-16 border-b border-[rgba(242,240,234,0.1)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-[rgba(242,240,234,0.1)]">
          <div>
            <p className="text-[0.8125rem] tracking-[0.04em] text-[#918d84] mb-4">
              02 · Current Open Calls
            </p>
            <h2 className="font-display font-light text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.08] tracking-[-0.01em] text-[#f2f0ea] text-balance">
              Invitations &amp; open contracts.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[0.9rem] leading-[1.68] text-[#b8b4aa]">
            Select any discipline below to read what we review, how our agreements
            are structured, and start a tailored submission.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {OPEN_CALLS.map((call) => (
            <article key={call.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectCall(call)}
                aria-label={`Read brief for ${call.title}`}
                className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-offset-8"
              >
                <div className="w-full overflow-hidden">
                  {call.imageUrl ? (
                    <ImageFrame
                      src={call.imageUrl}
                      alt={call.imageAlt ?? call.title}
                      aspectClass="aspect-[4/3]"
                      className="w-full border border-[rgba(242,240,234,0.09)]"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackTitle={call.title}
                    />
                  ) : (
                    <TheaterGeometricPlate />
                  )}
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 text-[0.8125rem] text-[#918d84]">
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono tabular-nums text-[#c9b896]">
                      {call.index}.
                    </span>
                    <span>{call.shortRole}</span>
                  </span>
                  <span className="whitespace-nowrap shrink-0">{call.contractType}</span>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.85rem] font-normal text-[#f2f0ea] leading-tight group-hover:text-[#dfd2b6] transition-colors duration-200">
                    {call.title}
                  </h3>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#918d84] group-hover:text-[#c9b896] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2.5 max-w-[50ch] text-[0.9rem] leading-[1.68] text-[#b8b4aa]">
                  {call.summary}
                </p>

                <span className="mt-4 inline-block text-[0.8125rem] text-[#f2f0ea]/85 border-b border-[rgba(242,240,234,0.2)] pb-0.5 self-start group-hover:border-[#c9b896] group-hover:text-[#c9b896] transition-colors duration-200">
                  Read brief &amp; submit
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
