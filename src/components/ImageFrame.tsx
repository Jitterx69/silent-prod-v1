import {useState} from 'react';
import {Film} from 'lucide-react';

interface ImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ImageFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackTitle = 'Silent Productions',
  priority = false,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#18181b] via-[#101012] to-[#09090b] border border-[rgba(242,240,234,0.1)] flex flex-col items-center justify-center gap-3 p-6 text-center ${aspectClass} ${className}`}
      >
        <Film className="w-6 h-6 text-[#c9b896]/70 stroke-[1.25]" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-[#b8b4aa]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#101012] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
}
