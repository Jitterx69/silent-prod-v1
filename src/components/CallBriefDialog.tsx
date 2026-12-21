import {useEffect, useRef} from 'react';
import {ArrowDownRight, X} from 'lucide-react';
import type {OpenCall} from '../data/houseData';
import {ImageFrame} from './ImageFrame';

interface CallBriefDialogProps {
  call: OpenCall | null;
  onClose: () => void;
  onApply: (call: OpenCall) => void;
}

export function CallBriefDialog({call, onClose, onApply}: CallBriefDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (call && !dialog.open) {
      dialog.showModal();
    } else if (!call && dialog.open) {
      dialog.close();
    }
  }, [call]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="call-brief-title"
      className="m-auto w-[min(820px,calc(100vw-2rem))] max-h-[90vh] overflow-y-auto bg-[#101012] text-[#f2f0ea] border border-[rgba(242,240,234,0.16)] p-0 shadow-2xl"
    >
      {call && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6 pb-5 border-b border-[rgba(242,240,234,0.1)]">
            <div>
              <p className="text-[0.8125rem] text-[#c9b896] flex items-center gap-2">
                <span className="font-mono tabular-nums">{call.index}</span>
                <span aria-hidden="true">·</span>
                <span>{call.contractType}</span>
              </p>
              <h2
                id="call-brief-title"
                className="mt-1.5 font-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-light leading-tight text-[#f2f0ea]"
              >
                {call.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close brief dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(242,240,234,0.15)] text-[#b8b4aa] hover:border-[#c9b896] hover:text-[#f2f0ea] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>

          <div className={`mt-6 grid grid-cols-1 ${call.imageUrl ? 'md:grid-cols-12 gap-6 items-center' : ''}`}>
            {call.imageUrl && (
              <div className="md:col-span-5">
                <ImageFrame
                  src={call.imageUrl}
                  alt={call.imageAlt ?? call.title}
                  aspectClass="aspect-[4/3]"
                  className="w-full border border-[rgba(242,240,234,0.08)]"
                  fallbackTitle={call.title}
                />
              </div>
            )}

            <div className={call.imageUrl ? 'md:col-span-7' : ''}>
              <p className="text-[0.9375rem] leading-[1.72] text-[#b8b4aa]">
                {call.description}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[rgba(242,240,234,0.1)]">
            <div>
              <h3 className="text-[0.8125rem] font-medium text-[#f2f0ea] tracking-[0.02em] mb-3">
                What to include
              </h3>
              <ul className="space-y-2.5">
                {call.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[0.875rem] leading-[1.55] text-[#b8b4aa]"
                  >
                    <span className="font-mono text-[0.75rem] tabular-nums text-[#c9b896] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[0.8125rem] font-medium text-[#f2f0ea] tracking-[0.02em] mb-3">
                How we work
              </h3>
              <p className="text-[0.875rem] leading-[1.68] text-[#b8b4aa]">
                {call.whatWeOffer}
              </p>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[rgba(242,240,234,0.1)] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[0.875rem] text-[#b8b4aa] hover:text-[#f2f0ea] transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => onApply(call)}
              className="inline-flex items-center justify-center gap-2 bg-[#f2f0ea] px-6 py-3 text-[0.875rem] font-medium text-[#09090b] hover:bg-[#dfd2b6] transition-colors cursor-pointer"
            >
              Submit for This Call
              <ArrowDownRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
