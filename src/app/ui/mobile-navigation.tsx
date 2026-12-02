"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { NavigationItem } from "./archive-data";

type MobileNavigationProps = {
  items: NavigationItem[];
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
        <span className="menu-mark" aria-hidden="true"><i /><i /></span>
        <span className="menu-word">{open ? "Close" : "Menu"}</span>
      </button>
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!open}>
        <div className="mobile-menu-heading"><span>EXPLORE THE ARCHIVE</span><span>{String(items.length).padStart(2, "0")} SECTIONS</span></div>
        {items.map((item, index) => (
          <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
            <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
