import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAECE3] via-[#F2F3EE] to-[#DFE3D5] text-[#4B5836] p-6 text-center ${className}`}
      >
        <Sparkles className="w-7 h-7 mb-3 opacity-60" aria-hidden="true" />
        <span className="font-display text-xl tracking-tight text-[#181B15]">
          {fallbackTitle || 'Shine Cleaning'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
