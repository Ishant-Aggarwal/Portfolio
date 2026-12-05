import { useState, useMemo } from 'react';
import { ArrowUpRight, Camera, Flame, Heart, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { PORTFOLIO, type PhotoItem } from '../data/portfolio';
import { PhotoLightbox } from './PhotoLightbox';

type GalleryTab = 'highlights' | 'top' | 'recent' | 'all';

const HIGHLIGHT_IDS = ['dubai-dhow-cruise', 'burj-khalifa', 'dubai-desert', 'mukteshwar-sunflower'];
const TOP_IDS = ['burj-khalifa', 'dubai-mall', 'dubai-dhow-cruise', 'museum-future'];
const RECENT_IDS = ['dubai-dhow-cruise', 'museum-future', 'dubai-frame', 'mukteshwar-bloom'];

export function PhotographySection() {
  const [tab, setTab] = useState<GalleryTab>('highlights');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const displayedPhotos = useMemo<PhotoItem[]>(() => {
    const pick = (ids: string[]) =>
      ids.map((id) => PORTFOLIO.photography.find((p) => p.id === id)!).filter(Boolean);

    if (tab === 'highlights') return pick(HIGHLIGHT_IDS);
    if (tab === 'top') return pick(TOP_IDS);
    if (tab === 'recent') return pick(RECENT_IDS);
    return PORTFOLIO.photography;
  }, [tab]);

  const activePhoto = activePhotoIndex !== null ? displayedPhotos[activePhotoIndex] ?? null : null;

  return (
    <section id="photography" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      {/* Darkroom Exhibition Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            02 // Photography Darkroom
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Through{' '}
            <span className="font-serif text-accent font-normal italic">the lens.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Dubai nights, desert dunes, and Mukteshwar blooms captured on{' '}
            <a
              href={PORTFOLIO.profile.instaUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-accent"
            >
              {PORTFOLIO.profile.instaHandle}
            </a>{' '}
            ({PORTFOLIO.profile.instaFollowers} followers).
          </p>
        </div>

        {/* Single-Row Gallery Controls */}
        <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
          <div
            className="flex flex-wrap items-center gap-1 rounded-full border border-white/12 bg-[#181528]/95 p-1 shadow-lg sm:flex-nowrap"
            role="tablist"
            aria-label="Filter photography frames"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'highlights'}
              onClick={() => {
                setTab('highlights');
                setActivePhotoIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-xs transition-all cursor-pointer ${
                tab === 'highlights' ? 'bg-accent font-bold' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Highlights</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'top'}
              onClick={() => {
                setTab('top');
                setActivePhotoIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-xs transition-all cursor-pointer ${
                tab === 'top' ? 'bg-accent font-bold' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>Most Liked</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'recent'}
              onClick={() => {
                setTab('recent');
                setActivePhotoIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-xs transition-all cursor-pointer ${
                tab === 'recent' ? 'bg-accent font-bold' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <span>Recent</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'all'}
              onClick={() => {
                setTab('all');
                setActivePhotoIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-xs transition-all cursor-pointer ${
                tab === 'all' ? 'bg-accent font-bold' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>All ({PORTFOLIO.photography.length})</span>
            </button>
          </div>

          <a
            href={PORTFOLIO.profile.instaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
          >
            <span>@picsbyishant</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Bento Gallery Grid */}
      <div
        className={`mt-10 grid gap-5 ${
          tab === 'all' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-12'
        }`}
      >
        {displayedPhotos.map((photo, index) => {
          const isLead = tab !== 'all' && index === 0;
          const isSecondaryWide = tab !== 'all' && index === 1;
          const colSpanClass =
            tab === 'all'
              ? ''
              : isLead
              ? 'md:col-span-6 lg:col-span-6 md:row-span-2'
              : isSecondaryWide
              ? 'md:col-span-6 lg:col-span-6'
              : 'md:col-span-6 lg:col-span-3';

          return (
            <article
              key={`${tab}-${photo.id}`}
              className={`group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-md ${colSpanClass}`}
            >
              <button
                type="button"
                onClick={() => setActivePhotoIndex(index)}
                className={`relative block w-full overflow-hidden text-left cursor-pointer ${
                  isLead
                    ? 'aspect-[4/4.2] md:h-full md:min-h-[450px]'
                    : isSecondaryWide
                    ? 'aspect-[16/9]'
                    : 'aspect-[4/4.3]'
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Strong Editorial Gradient Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15" />

                {/* Top Badges */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-100 backdrop-blur-md">
                    {tab === 'top' ? `#${index + 1} Most Liked` : photo.tags[0]}
                  </span>

                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3 w-3 fill-current text-accent" />
                      {photo.likes}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-300">
                      <MessageCircle className="h-3 w-3" />
                      {photo.comments}
                    </span>
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-4 pt-10 sm:p-5 sm:pt-12">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-accent">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {photo.location}
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span className="whitespace-nowrap text-zinc-200">{photo.date}</span>
                  </div>
                  <h3
                    className={`font-display mt-1.5 font-bold text-white ${
                      isLead ? 'text-2xl sm:text-3xl' : 'text-lg'
                    }`}
                  >
                    {photo.title}
                  </h3>
                  {isLead && (
                    <p className="mt-2 line-clamp-2 max-w-md text-sm text-zinc-300">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </button>
            </article>
          );
        })}
      </div>

      <PhotoLightbox
        photo={activePhoto}
        onClose={() => setActivePhotoIndex(null)}
        onPrev={() =>
          setActivePhotoIndex((prev) =>
            prev === null ? null : (prev - 1 + displayedPhotos.length) % displayedPhotos.length
          )
        }
        onNext={() =>
          setActivePhotoIndex((prev) =>
            prev === null ? null : (prev + 1) % displayedPhotos.length
          )
        }
      />
    </section>
  );
}
