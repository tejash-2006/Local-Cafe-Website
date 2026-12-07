import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { CAFE_CONFIG, GalleryMediaItem } from '../config/cafeConfig';

type GalleryFilter = 'All' | 'Coffee & Bites' | 'Space' | 'Behind the Bar';

const FILTERS: GalleryFilter[] = [
  'All',
  'Coffee & Bites',
  'Space',
  'Behind the Bar',
];

function GalleryTile({
  item,
  index,
  onOpen,
}: {
  item: GalleryMediaItem;
  index: number;
  onOpen: (item: GalleryMediaItem) => void;
}) {
  const [failed, setFailed] = useState(false);

  // Asymmetric Bento span pattern on desktop (md+)
  const spanClass =
    item.aspect === 'wide' && index % 3 === 0
      ? 'md:col-span-2 aspect-[16/10]'
      : item.aspect === 'wide'
        ? 'md:col-span-1 aspect-[4/3]'
        : 'md:col-span-1 aspect-[3/4]';

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`View ${item.title}`}
      className={`group relative rounded-2xl overflow-hidden border border-[#B9A58C]/35 bg-[#EAE0D0] text-left cursor-pointer w-full ${spanClass}`}
    >
      {item.type === 'photo' ? (
        !failed ? (
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center font-mono text-xs text-[#30271F]">
            {item.title}
          </div>
        )
      ) : (
        <div className="relative w-full h-full">
          <img
            src={item.poster || item.src}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-[#30271F]/85 text-[#F5EFE5] font-mono text-[11px] uppercase tracking-wider px-2.5 py-1.5 rounded-md">
            <Play className="w-3 h-3 text-[#F26A21] fill-[#F26A21]" aria-hidden="true" />
            <span>Reel</span>
          </div>
        </div>
      )}

      {/* Measured contrast scrim for hover/caption */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#211D19]/85 via-[#211D19]/20 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200"
      />

      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-200">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#E8C76A]">
            {item.category}
          </p>
          <p className="text-sm font-medium text-[#F5EFE5] mt-0.5">
            {item.title}
          </p>
        </div>
        <span className="shrink-0 w-9 h-9 rounded-lg bg-[#F26A21] text-[#211D19] inline-flex items-center justify-center">
          <Maximize2 className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </motion.button>
  );
}

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') {
      return CAFE_CONFIG.gallery.items;
    }
    return CAFE_CONFIG.gallery.items.filter(
      (item) => item.category === activeFilter
    );
  }, [activeFilter]);

  const selectedIndex = useMemo(
    () => filteredItems.findIndex((item) => item.id === selectedId),
    [filteredItems, selectedId]
  );

  const selectedItem =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const goNext = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const next = filteredItems[(selectedIndex + 1) % filteredItems.length];
    setSelectedId(next.id);
  }, [filteredItems, selectedIndex]);

  const goPrev = useCallback(() => {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const prev =
      filteredItems[
        (selectedIndex - 1 + filteredItems.length) % filteredItems.length
      ];
    setSelectedId(prev.id);
  }, [filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selectedItem) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, goNext, goPrev]);

  return (
    <section
      id="gallery"
      className="bg-[#F5EFE5] text-[#211D19] py-20 md:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-[640px] space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A21] font-bold">
              {CAFE_CONFIG.gallery.kicker}
            </p>
            <h2 className="font-mono font-bold tracking-[-0.02em] leading-[1.12] text-[#211D19] text-[clamp(1.85rem,3.3vw,3rem)]">
              {CAFE_CONFIG.gallery.heading}
            </h2>
            <p className="text-base leading-[1.6] text-[#30271F]/85">
              {CAFE_CONFIG.gallery.subcopy}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE0D0] rounded-xl border border-[#B9A58C]/35 self-start"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg font-mono text-xs uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#30271F] text-[#F5EFE5]'
                      : 'text-[#30271F] hover:text-[#F26A21]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Masonry / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 grid-flow-dense items-stretch">
          {filteredItems.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={idx}
              onOpen={(clicked) => setSelectedId(clicked.id)}
            />
          ))}
        </div>
      </div>

      {/* Unified Photo & Video Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedId(null)}
          className="fixed inset-0 z-50 bg-[#211D19]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1040px] bg-[#30271F] border border-[#B9A58C]/30 rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#B9A58C]/20">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B9A58C] min-w-0">
                <span className="text-[#E8C76A] uppercase shrink-0">
                  {selectedItem.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate text-[#F5EFE5]">
                  {selectedItem.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close lightbox"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#F5EFE5] hover:bg-[#F26A21] hover:text-[#211D19] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Media Viewport */}
            <div className="relative bg-[#211D19] flex items-center justify-center max-h-[70vh] min-h-[300px]">
              {selectedItem.type === 'photo' ? (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              ) : (
                <video
                  key={selectedItem.src}
                  src={selectedItem.src}
                  poster={selectedItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>

            {/* Bottom Caption + Prev/Next */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-[#B9A58C]/20">
              <p className="text-sm text-[#F5EFE5]/85">{selectedItem.caption}</p>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs text-[#B9A58C] mr-2 tabular-nums">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous item"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#B9A58C]/35 text-[#F5EFE5] hover:border-[#F26A21] hover:text-[#F26A21] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next item"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#B9A58C]/35 text-[#F5EFE5] hover:border-[#F26A21] hover:text-[#F26A21] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
