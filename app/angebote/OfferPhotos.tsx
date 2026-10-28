'use client';

import Image from 'next/image';
import { useState } from 'react';

type Photo = { src: string; alt: string };

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={direction === 'left' ? 'M12 5 L7 10 L12 15' : 'M8 5 L13 10 L8 15'} />
    </svg>
  );
}

export function OfferPhotos({ images, className }: { images: Photo[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const photo = images[index] ?? images[0];

  if (!photo) return null;

  const step = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + count) % count);
  };

  return (
    <div className={`mx-auto flex w-full max-w-xs flex-col lg:mx-0 lg:h-full lg:max-w-none ${className ?? ''}`}>
      <div className="relative lg:min-h-[28rem] lg:flex-1">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={1200}
          height={1500}
          sizes="(min-width: 1024px) 40vw, 320px"
          className="h-52 w-full object-cover lg:absolute lg:inset-0 lg:h-full"
        />
        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Vorheriges Bild"
              className="absolute top-1/2 left-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-900"
            >
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Nächstes Bild"
              className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-900"
            >
              <Arrow direction="right" />
            </button>
          </>
        ) : null}
      </div>
      {count > 1 ? (
        <p className="mt-2 text-center text-sm text-stone-600">
          {index + 1} / {count}
        </p>
      ) : null}
    </div>
  );
}
