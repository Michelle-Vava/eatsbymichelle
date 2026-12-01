import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '../data/photos';

type Props = { photos: Photo[]; index: number | null; onChange: (i: number | null) => void };

/** Full-screen photo viewer: arrows, swipe, Esc to close. Built on <dialog> for focus handling. */
export default function Lightbox({ photos, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const n = photos.length;
  const go = (step: number) => index !== null && onChange((index + step + n) % n);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const photo = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 text-cream backdrop:bg-black/90 backdrop:backdrop-blur-sm"
    >
      {photo && (
        <figure className="flex h-dvh w-screen flex-col items-center justify-center gap-4 p-4 sm:p-10">
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className="lightbox-img max-h-[78dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
          <figcaption className="text-center text-sm text-muted">
            {photo.alt} <span className="ml-2 text-gold">{index! + 1} / {n}</span>
          </figcaption>
        </figure>
      )}
      <button type="button" onClick={() => onChange(null)} aria-label="Close" className="lb-btn absolute top-4 right-4">
        <X className="h-5 w-5" />
      </button>
      <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="lb-btn absolute top-1/2 left-3 -translate-y-1/2 sm:left-6">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next photo" className="lb-btn absolute top-1/2 right-3 -translate-y-1/2 sm:right-6">
        <ChevronRight className="h-6 w-6" />
      </button>
    </dialog>
  );
}
