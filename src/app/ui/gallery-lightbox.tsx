"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  src: string;
  alt: string;
  number: number;
};

type GalleryLightboxProps = {
  items: GalleryItem[];
};

export default function GalleryLightbox({ items }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const move = useCallback((direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + items.length) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Tab" && dialogRef.current) {
        const controls = Array.from(dialogRef.current.querySelectorAll<HTMLButtonElement>("button:not([disabled])"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, move]);

  return (
    <>
      <div className="archive-gallery">
        {items.map((item, index) => (
          <button
            className="gallery-card"
            key={item.src}
            type="button"
            aria-label={`Open photograph ${item.number}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
          >
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 22vw" quality={95} />
            <span className="gallery-card-label">ARCHIVE · {String(item.number).padStart(2, "0")}</span>
            <span className="gallery-card-open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox-backdrop" onClick={close}>
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph ${activeIndex + 1} of ${items.length}`}
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="lightbox-close" type="button" aria-label="Close image viewer" onClick={close} ref={closeRef}>×</button>
            <button className="lightbox-arrow lightbox-previous" type="button" aria-label="Previous photograph" onClick={() => move(-1)}>←</button>
            <div className="lightbox-image-wrap">
              <Image src={items[activeIndex].src} alt={items[activeIndex].alt} fill sizes="1292px" quality={95} priority />
            </div>
            <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next photograph" onClick={() => move(1)}>→</button>
            <div className="lightbox-caption"><span>{String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>{items[activeIndex].alt}</div>
          </div>
        </div>
      )}
    </>
  );
}
