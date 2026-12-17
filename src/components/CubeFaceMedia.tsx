import { useState } from 'react';
import { CubeFaceData } from '../data/cubeFaces';

interface CubeFaceMediaProps {
  face: CubeFaceData;
  onSelect: (index: number) => void;
}

export function CubeFaceMedia({ face, onSelect }: CubeFaceMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      onClick={() => onSelect(face.id)}
      className={`cube-face ${face.faceClass} rounded-sm border border-light-outline-variant bg-light-surface-container-lowest`}
    >
      {!hasError ? (
        <img
          src={face.imageUrl}
          alt={face.imageAlt}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <div
          aria-label={face.imageAlt}
          className="w-full h-full flex flex-col items-center justify-center p-gutter-md bg-gradient-to-br from-light-surface-container-high via-light-surface-variant to-light-secondary-container/40 text-light-on-surface"
        >
          <span className="material-symbols-outlined text-display-lg text-light-primary mb-gutter-sm" aria-hidden="true">
            deployed_code
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase text-center">
            {face.badgeLabel}
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-light-inverse-surface px-gutter-sm py-gutter-xs sm:px-gutter-md sm:py-gutter-sm flex flex-col pointer-events-none">
        <span className="font-mono text-mono-sm text-light-inverse-primary">
          {face.badgeLabel}
        </span>
        <span className="font-headline text-label-lg sm:text-title-lg text-light-inverse-on-surface truncate">
          {face.shortTitle}
        </span>
      </div>
    </div>
  );
}
