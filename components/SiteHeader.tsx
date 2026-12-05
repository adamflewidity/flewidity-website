"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function FMark({ className = "" }: { className?: string }) {
  return <span className={`fmark ${className}`} aria-hidden="true" />;
}

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#people", label: "People" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Plain words, top right. Transparent while it sits over the opening photo,
 * solid once the page proper scrolls beneath it. Without JavaScript it is
 * always solid.
 */
export default function SiteHeader({ alwaysSolid = false }) {
  const [solid, setSolid] = useState(alwaysSolid);

  useEffect(() => {
    const end = document.getElementById("story-end");
    if (alwaysSolid || !end) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      setSolid(end.getBoundingClientRect().top < 64);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [alwaysSolid]);

  return (
    <header className="site-header" data-solid={solid || undefined}>
      <div className="site-header-in">
        <Link href="/" className="brand" aria-label="Flewidity, home">
          <FMark />
          <span className="brand-word">Flewidity</span>
        </Link>
        <nav aria-label="Sections" className="nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
