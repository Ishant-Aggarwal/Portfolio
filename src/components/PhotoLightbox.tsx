import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Heart, MapPin, MessageCircle, X } from 'lucide-react';
import type { PhotoItem } from '../data/portfolio';

interface PhotoLightboxProps {
  photo: PhotoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoLightbox({ photo, onClose, onPrev, onNext }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose, onPrev, onNext]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0c0e16] shadow-2xl md:grid-cols-12"
      >
        {/* Image Frame */}
        <div className="relative flex items-center justify-center bg-[#06070b] md:col-span-7">
          <img
            src={photo.image}
            alt={photo.title}
            className="max-h-[55vh] w-full object-contain md:max-h-[82vh]"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2 text-white backdrop-blur hover:bg-black/90 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2 text-white backdrop-blur hover:bg-black/90 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Editorial Details Panel */}
        <div className="flex flex-col justify-between p-6 md:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-accent">@picsbyishant</p>
                <h3 className="font-display mt-1 text-2xl font-bold text-white">
                  {photo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo lightbox"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {photo.location}
              </span>
              <span>•</span>
              <span>{photo.date}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-200">{photo.caption}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {photo.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-5 font-mono text-xs text-zinc-200">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4 fill-current text-accent" />
                {photo.likes} likes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4 text-zinc-400" />
                {photo.comments} comments
              </span>
            </div>

            <a
              href={photo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-accent inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold"
            >
              <span>View Original Post on Instagram</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
