import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Academic Visual',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E9EEE5] text-[#302B28] p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-[#B86F52] mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg font-medium text-[#302B28]">{fallbackLabel}</p>
        <p className="text-xs text-[#5C544E] mt-1">Ms. Kavya Nair · Illustrative Portfolio</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="eager"
    />
  );
}
