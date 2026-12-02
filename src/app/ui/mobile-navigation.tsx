"use client";

import { useEffect, useState } from "react";

type MobileNavigationProps = {
  items: [string, string][];
};

export default function MobileNavigation({ items }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className={`mobile-navigation${open ? " is-open" : ""}`}>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span />
      </button>
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!open}>
        {items.map(([label, id], index) => (
          <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>{label}
          </a>
        ))}
      </nav>
    </div>
  );
}
