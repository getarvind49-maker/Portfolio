"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function MobileNav({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-nav-btn"
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
      </button>
      {open && (
        <nav className="mobile-nav" aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={"#" + s.id}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              {s.title}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
