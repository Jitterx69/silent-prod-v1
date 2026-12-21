import {useState} from 'react';
import {Check, Copy, Mail} from 'lucide-react';
import {HOUSE_EMAIL, HOUSE_NAME} from '../data/houseData';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(HOUSE_EMAIL);
    } catch {
      const area = document.createElement('textarea');
      area.value = HOUSE_EMAIL;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer id="contact" className="scroll-mt-16 bg-[#09090b]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-20 pb-12 md:pt-24 md:pb-14">
        <div className="pb-16 border-b border-[rgba(242,240,234,0.1)] flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-[54ch]">
            <p className="text-[0.8125rem] tracking-[0.04em] text-[#918d84] mb-4">
              Direct Correspondence
            </p>
            <h2 className="font-display font-light text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.015em] text-[#f2f0ea] text-balance">
              Every conversation begins directly with the house.
            </h2>
            <p className="mt-4 text-[0.925rem] leading-[1.7] text-[#b8b4aa]">
              For scripts, private screeners, contract inquiries, or representation
              introductions, write straight to our producers desk.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <a
              href={`mailto:${HOUSE_EMAIL}`}
              className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-normal text-[#c9b896] hover:text-[#dfd2b6] border-b border-[#c9b896]/35 pb-1 transition-colors break-all"
            >
              {HOUSE_EMAIL}
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[rgba(242,240,234,0.16)] px-4 py-2 text-[0.8125rem] text-[#f2f0ea] hover:border-[#c9b896] hover:text-[#c9b896] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                    Copy address
                  </>
                )}
              </button>

              <a
                href={`mailto:${HOUSE_EMAIL}?subject=${encodeURIComponent('Inquiry — Silent Productions')}`}
                className="inline-flex items-center gap-2 border border-[#c9b896]/50 bg-[#c9b896]/10 px-4 py-2 text-[0.8125rem] text-[#f2f0ea] hover:bg-[#c9b896] hover:text-[#09090b] transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                Open mail client
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[0.8125rem] text-[#918d84]">
          <div className="flex items-center gap-3">
            <span className="font-display text-[1.15rem] text-[#f2f0ea]">
              {HOUSE_NAME}
            </span>
            <span aria-hidden="true">·</span>
            <span>Films &amp; Theater</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a href="#ethos" className="hover:text-[#f2f0ea] transition-colors">
              Ethos
            </a>
            <a href="#open-calls" className="hover:text-[#f2f0ea] transition-colors">
              Open Calls
            </a>
            <a href="#roster" className="hover:text-[#f2f0ea] transition-colors">
              Roster
            </a>
            <a href="#submissions" className="hover:text-[#f2f0ea] transition-colors">
              Submit
            </a>
          </nav>

          <span>© 2026 {HOUSE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
