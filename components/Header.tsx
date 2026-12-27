"use client";

import { useEffect, useState } from "react";
import { menu, profile } from "@/app/profile";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="gnb">
      <div className="wrap gnb-inner">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="gnb-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "닫기" : "메뉴"}
        </button>
        <nav id="gnb-menu" className={open ? "nav is-open" : "nav"} aria-label="주 메뉴">
          {menu.map((m) => (
            <a key={m.href} href={m.href} onClick={() => setOpen(false)}>
              {m.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
