"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

/**
 * Static history photos with a lightbox. These pages carry readable text, so
 * the lightbox zooms and pans rather than only enlarging to fit.
 */
export function HistoryPhotoSlider({ photos }: { photos: string[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const total = photos.length;

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      setActive((v) => (v + dir + total) % total);
      resetView();
    },
    [total, resetView]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.5, 4));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.5, 1));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  // Panning only matters once zoomed in; at 1x the image already fits.
  useEffect(() => {
    if (zoom === 1) setOffset({ x: 0, y: 0 });
  }, [zoom]);

  if (total === 0) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    if (zoom === 1) return;
    drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    setOffset({
      x: drag.current.ox + (e.clientX - drag.current.x),
      y: drag.current.oy + (e.clientY - drag.current.y),
    });
  };

  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-600">
        Riwayat Santo Pelindung
      </h3>

      <button
        type="button"
        onClick={() => {
          resetView();
          setOpen(true);
        }}
        aria-label={`Perbesar halaman ${active + 1}`}
        className="group relative mt-3 block aspect-[4/5] w-full overflow-hidden border border-parish-100 bg-parish-50"
      >
        <Image
          src={photos[active]}
          alt={`Riwayat Santo Pelindung halaman ${active + 1}`}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(min-width: 1024px) 380px, 100vw"
        />
        <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[.14em] text-white opacity-0 transition-opacity group-hover:opacity-100">
          <ZoomIn size={11} />
          Perbesar
        </span>
      </button>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Sebelumnya"
          className="flex h-8 w-8 shrink-0 items-center justify-center border border-parish-200 text-parish-700 transition-colors hover:bg-parish-600 hover:text-white"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex flex-1 flex-wrap justify-center gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setActive(i);
                resetView();
              }}
              aria-label={`Ke halaman ${i + 1}`}
              className={`h-1.5 transition-all duration-300 ${
                i === active ? "w-6 bg-gold-600" : "w-2.5 bg-parish-200 hover:bg-parish-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Berikutnya"
          className="flex h-8 w-8 shrink-0 items-center justify-center border border-parish-200 text-parish-700 transition-colors hover:bg-parish-600 hover:text-white"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <p className="mt-2 text-center text-[11px] text-parish-700/60">
        {active + 1} / {total} &mdash; klik gambar untuk memperbesar
      </p>

      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-black/90">
          <div className="flex shrink-0 items-center justify-between px-4 py-3 text-white">
            <span className="text-[11px] uppercase tracking-[.2em] text-white/70">
              Riwayat {active + 1} / {total}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(z - 0.5, 1))}
                disabled={zoom <= 1}
                aria-label="Perkecil"
                className="flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <ZoomOut size={18} />
              </button>
              <span className="w-12 text-center text-xs text-white/70">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(z + 0.5, 4))}
                disabled={zoom >= 4}
                aria-label="Perbesar"
                className="flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <ZoomIn size={18} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup"
                className="ml-2 flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "default" }}
          >
            <div
              className="absolute inset-0"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                transition: dragging ? "none" : "transform 200ms ease-out",
              }}
            >
              <Image
                src={photos[active]}
                alt={`Riwayat Santo Pelindung halaman ${active + 1}`}
                fill
                className="select-none object-contain"
                sizes="100vw"
                draggable={false}
                priority
              />
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Sebelumnya"
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/25"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Berikutnya"
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/25"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <p className="shrink-0 px-4 py-3 text-center text-[11px] text-white/45">
            Gunakan &larr; &rarr; untuk berpindah, + / &minus; untuk zoom, Esc untuk menutup
            {zoom > 1 && " · seret gambar untuk menggeser"}
          </p>
        </div>
      )}
    </div>
  );
}
