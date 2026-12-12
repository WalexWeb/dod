import { useEffect, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { lineReveal } from "../../lib/animations";
import { resolveAssetUrl, useSiteContent } from "../../data/adminContent";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const { photos } = useSiteContent();
  const activePhoto = active !== null ? photos[active] : null;
  const isOpen = active !== null;

  // Закрытие по Esc
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <section
      id="gallery"
      className="border-b border-[#2A2E2A] bg-[#0C0E0C] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-350 px-5 lg:px-8">
        <m.div
          variants={lineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="mb-3 font-mono text-sm tracking-[0.25em] text-[#F5A623]">
            // 05 — АРХИВ
          </p>
          <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#E8EDE8] sm:text-4xl">
            МАТЕРИАЛЬНАЯ
            <br />
            БАЗА
          </h2>
        </m.div>

        <div className="relative">
          {/* Сетка миниатюр */}
          <div
            className={`grid grid-cols-2 gap-px border border-[#2A2E2A] transition-opacity duration-300 lg:grid-cols-4 ${
              isOpen ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            {photos.map((img, i) => (
              <m.figure
                key={i}
                variants={lineReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                onClick={() => setActive(i)}
                className={`group relative cursor-pointer overflow-hidden bg-[#0A0C0A] ${
                  i === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <div
                  className={`relative ${
                    i === 0 ? "aspect-square" : "aspect-4/3"
                  } overflow-hidden`}
                >
                  <img
                    src={resolveAssetUrl(img.src)}
                    alt={img.cap}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 transition group-hover:bg-transparent" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#2A2E2A] bg-[#0A0C0A]/90 px-3 py-2 backdrop-blur-sm">
                  <p className="font-mono text-xs tracking-[0.15em] text-[#F5A623]">
                    {img.cap}
                  </p>
                </figcaption>
              </m.figure>
            ))}
          </div>

          {/* Лайтбокс поверх блока */}
          <AnimatePresence>
            {activePhoto && (
              <m.div
                key="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-20"
                onClick={() => setActive(null)}
              >
                <m.figure
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative m-0 h-full w-full cursor-zoom-out overflow-hidden border border-[#2A2E2A] bg-[#0A0C0A]"
                >
                  <img
                    src={resolveAssetUrl(activePhoto.src)}
                    alt={activePhoto.cap}
                    className="h-full w-full object-contain"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActive(null);
                    }}
                    aria-label="Закрыть"
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-[#F5A623] bg-[#0A0C0A]/80 text-[#F5A623] backdrop-blur-sm transition hover:bg-[#F5A623] hover:text-[#0A0C0A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <figcaption className="absolute inset-x-0 bottom-0 border-t border-[#2A2E2A] bg-[#0A0C0A]/90 px-4 py-3 backdrop-blur-sm">
                    <p className="font-mono text-xs tracking-[0.15em] text-[#F5A623]">
                      {activePhoto.cap}
                    </p>
                  </figcaption>
                </m.figure>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
