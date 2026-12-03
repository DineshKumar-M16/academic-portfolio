"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  people?: string;
  description?: string;
  number: number;
};

type GalleryLightboxProps = {
  items: GalleryItem[];
  className?: string;
  collectionLabel?: string;
};

const placeholder = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PHJlY3QgZmlsbD0iI2U3ZTVkYyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ii8+PC9zdmc+";

export default function GalleryLightbox({
  items,
  className = "",
  collectionLabel = "PHOTOGRAPH",
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const pointerMap = useRef(new Map<number, { x: number; y: number }>());
  const gestureStart = useRef({ x: 0, y: 0, scale: 1, distance: 0 });

  const close = useCallback(() => {
    setActiveIndex(null);
    setScale(1);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const move = useCallback((direction: number) => {
    setScale(1);
    setActiveIndex((current) =>
      current === null ? current : (current + direction + items.length) % items.length,
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight" && scale === 1) move(1);
      if (event.key === "ArrowLeft" && scale === 1) move(-1);
      if (event.key === "Tab" && dialogRef.current) {
        const controls = Array.from(
          dialogRef.current.querySelectorAll<HTMLButtonElement>("button:not([disabled])"),
        );
        const first = controls[0];
        const last = controls.at(-1);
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
  }, [activeIndex, close, move, scale]);

  function pointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerMap.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointerMap.current.size === 1) {
      gestureStart.current = { x: event.clientX, y: event.clientY, scale, distance: 0 };
    } else if (pointerMap.current.size === 2) {
      const [first, second] = [...pointerMap.current.values()];
      gestureStart.current = {
        ...gestureStart.current,
        scale,
        distance: Math.hypot(first.x - second.x, first.y - second.y),
      };
    }
  }

  function pointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointerMap.current.has(event.pointerId)) return;
    pointerMap.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointerMap.current.size === 2 && gestureStart.current.distance > 0) {
      const [first, second] = [...pointerMap.current.values()];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      setScale(Math.min(4, Math.max(1, gestureStart.current.scale * distance / gestureStart.current.distance)));
    }
  }

  function pointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const start = gestureStart.current;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    pointerMap.current.delete(event.pointerId);
    if (pointerMap.current.size === 0 && start.scale === 1) {
      if (Math.abs(deltaX) > 70 && Math.abs(deltaX) > Math.abs(deltaY)) move(deltaX < 0 ? 1 : -1);
      else if (deltaY > 110 && Math.abs(deltaY) > Math.abs(deltaX)) close();
    }
  }

  const activeItem = activeIndex === null ? null : items[activeIndex];

  return (
    <>
      <div className={`archive-gallery ${className}`.trim()}>
        {items.map((item, index) => (
          <button
            className="gallery-card"
            key={item.src}
            type="button"
            aria-label={`Open ${collectionLabel.toLowerCase()} ${item.number}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              pointerMap.current.clear();
              setScale(1);
              setActiveIndex(index);
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              quality={75}
              placeholder="blur"
              blurDataURL={placeholder}
            />
            <span className="gallery-card-index" aria-hidden="true">{String(item.number).padStart(2, "0")}</span>
            <span className="gallery-card-open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div className="lightbox-backdrop" onClick={close}>
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${collectionLabel} ${activeIndex + 1} of ${items.length}`}
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="lightbox-close" type="button" aria-label="Close image viewer" onClick={close} ref={closeRef}>
              <span aria-hidden="true">×</span>
            </button>
            <div className="lightbox-visual">
              <button className="lightbox-arrow lightbox-previous" type="button" aria-label="Previous image" onClick={() => move(-1)}>←</button>
              <div
                className="lightbox-image-wrap"
                onPointerDown={pointerDown}
                onPointerMove={pointerMove}
                onPointerUp={pointerUp}
                onPointerCancel={(event) => pointerMap.current.delete(event.pointerId)}
                onDoubleClick={() => setScale((current) => current > 1 ? 1 : 2)}
              >
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 72vw"
                  quality={95}
                  priority
                  unoptimized
                  draggable={false}
                  style={{ transform: `scale(${scale})` }}
                />
              </div>
              <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next image" onClick={() => move(1)}>→</button>
            </div>
            <aside className="lightbox-details" aria-live="polite">
              <span className="lightbox-detail-kicker">
                {collectionLabel} {String(activeItem.number).padStart(2, "0")}
                <i aria-hidden="true" />
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <h2>{activeItem.caption ? "A moment in the archive" : "From the academic archive"}</h2>
              {activeItem.caption ? (
                <>
                  <p className="lightbox-source-label">CAPTION FROM THE BIOGRAPHY</p>
                  <p className="lightbox-source-caption">{activeItem.caption}</p>
                  {activeItem.people && <p className="lightbox-people">{activeItem.people}</p>}
                </>
              ) : (
                <>
                  <p className="lightbox-source-label">ARCHIVE NOTE</p>
                  <p className="lightbox-unverified">{activeItem.description ?? "This archival image is shown at full size for closer viewing."}</p>
                </>
              )}
              <div className="lightbox-actions">
                <button type="button" onClick={() => setScale((current) => current > 1 ? 1 : 2)} aria-pressed={scale > 1}>
                  {scale > 1 ? "Fit image" : "Zoom image"}
                </button>
                <span>Swipe to browse · pinch or double-tap to zoom</span>
              </div>
              <p className="lightbox-source-note">Source: biographical résumé.</p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
