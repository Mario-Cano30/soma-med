import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  image: string;
  title?: string;
  meta?: string;
  caption?: string;
}

/** Visor ampliado de imágenes (atlas, preguntas, tarjetas). */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const count = items.length;
  const item = items[index];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, count, onClose, onIndex]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? "Imagen ampliada"}
      onClick={onClose}
    >
      <div
        className="animate-slide-up mx-auto flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <div className="min-w-0">
            {item.title && (
              <p className="truncate text-sm font-semibold text-ink">
                {item.title}
              </p>
            )}
            {item.meta && (
              <p className="truncate text-[11px] text-ink3">{item.meta}</p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {count > 1 && (
              <span className="num text-xs font-semibold text-ink3">
                {index + 1} / {count}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="icon-btn"
              aria-label="Cerrar imagen"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-surface2 p-2 sm:p-4">
          <img
            src={item.image}
            alt={item.title ?? "Imagen ampliada"}
            className="max-h-full max-w-full rounded-lg object-contain"
          />
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => onIndex((index - 1 + count) % count)}
                className="absolute top-1/2 left-2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-lg backdrop-blur transition hover:bg-surface"
                aria-label="Imagen anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => onIndex((index + 1) % count)}
                className="absolute top-1/2 right-2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-lg backdrop-blur transition hover:bg-surface"
                aria-label="Imagen siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {item.caption && (
          <p className="max-h-36 overflow-y-auto border-t border-line px-4 py-3 text-xs leading-relaxed text-ink2">
            {item.caption}
          </p>
        )}
      </div>
    </div>
  );
}
