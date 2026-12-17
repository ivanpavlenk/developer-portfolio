'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import type { ProjectImage } from '../model/project.types';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent';

type ProjectGalleryProps = {
  images: readonly ProjectImage[];
};

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const active = activeIndex === null ? null : images[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }

    if (activeIndex === null) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }
  }, [activeIndex]);

  return (
    <>
      <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-2">
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              className={`${focusRing} block w-full overflow-hidden rounded-plate`}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-auto w-full object-cover"
              />
              <span className="sr-only">Open a larger preview</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(72rem,calc(100%-2rem))] max-w-[calc(100%-2rem)] overflow-auto border-0 bg-transparent p-0 backdrop:bg-black/80"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setActiveIndex(null);
          }
        }}
      >
        {active ? (
          <div className="overflow-hidden rounded-plate bg-canvas">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p id={titleId} className="truncate text-sm text-text-muted">
                {active.alt}
              </p>
              <button
                type="button"
                className={`${focusRing} shrink-0 text-sm font-medium text-text`}
                onClick={() => setActiveIndex(null)}
              >
                Close
              </button>
            </div>
            <Image
              src={active.src}
              alt=""
              width={active.width}
              height={active.height}
              sizes="90vw"
              className="h-auto max-h-[calc(100dvh-6rem)] w-full object-contain"
            />
          </div>
        ) : null}
      </dialog>
    </>
  );
}
