import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: string[];
  alt?: string;
}

export function ImageGallery({ images, alt = "Property photo" }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasImages = images.length > 0;
  const displayImages = hasImages ? images : ["/placeholder.jpg"];

  const goTo = useCallback(
    (index: number) => {
      setSelectedIndex(((index % displayImages.length) + displayImages.length) % displayImages.length);
    },
    [displayImages.length]
  );

  const prev = useCallback(() => goTo(selectedIndex - 1), [goTo, selectedIndex]);
  const next = useCallback(() => goTo(selectedIndex + 1), [goTo, selectedIndex]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxOpen, prev, next]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxOpen]);

  return (
    <>
      {/* Main gallery grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Hero image */}
        <div
          className="md:col-span-3 aspect-video rounded-2xl overflow-hidden bg-muted relative cursor-pointer group"
          onClick={() => { setSelectedIndex(0); setLightboxOpen(true); }}
        >
          <img
            src={displayImages[selectedIndex]}
            alt={`${alt} ${selectedIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {displayImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground shadow-md hover:bg-background transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground shadow-md hover:bg-background transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <div className="absolute bottom-3 right-3 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="bg-background/80 backdrop-blur-sm shadow-md hover:bg-background"
              onClick={(e) => { e.stopPropagation(); setLightboxOpen(true); }}
            >
              <Expand className="h-4 w-4 mr-2" />
              View all {displayImages.length} photos
            </Button>
          </div>
          <div className="absolute bottom-3 left-3 rounded-full bg-background/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-foreground shadow-sm">
            {selectedIndex + 1} / {displayImages.length}
          </div>
        </div>

        {/* Thumbnail strip (desktop) */}
        <div className="hidden md:flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-1">
          {displayImages.map((url, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={`flex-shrink-0 rounded-xl overflow-hidden bg-muted transition-all ${
                i === selectedIndex
                  ? "ring-2 ring-gold ring-offset-2 ring-offset-background"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={url}
                alt={`${alt} thumbnail ${i + 1}`}
                className="w-full h-20 object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Mobile thumbnail strip */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2 md:hidden">
          {displayImages.map((url, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={`flex-shrink-0 rounded-lg overflow-hidden bg-muted transition-all ${
                i === selectedIndex
                  ? "ring-2 ring-gold ring-offset-1 ring-offset-background"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={url}
                alt={`${alt} thumbnail ${i + 1}`}
                className="w-16 h-12 object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox overlay */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 z-10 text-white/80 text-sm font-medium">
            {selectedIndex + 1} of {displayImages.length}
          </div>

          {/* Prev/Next */}
          {displayImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Main image */}
          <img
            src={displayImages[selectedIndex]}
            alt={`${alt} ${selectedIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Bottom thumbnails in lightbox */}
          {displayImages.length > 1 && (
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[90vw] pb-1 px-2"
              onClick={(e) => e.stopPropagation()}
            >
              {displayImages.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedIndex(i)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden transition-all ${
                    i === selectedIndex
                      ? "ring-2 ring-gold opacity-100"
                      : "opacity-40 hover:opacity-80"
                  }`}
                >
                  <img src={url} alt="" className="w-16 h-12 object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
