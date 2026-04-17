import { useState, ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
}

export default function LazyImage({ src, alt, fallback, className = '', ...props }: LazyImageProps) {
  const [imageSrc, setImageSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    if (fallback) {
      setImageSrc(fallback);
      setHasError(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#f7d65e] border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {hasError ? (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          <ImageOff className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
        </div>
      ) : (
        <img
          src={imageSrc}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
          className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}
          {...props}
        />
      )}
    </div>
  );
}

