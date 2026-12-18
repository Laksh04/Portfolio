"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";
import { nav, site } from "@/lib/content";
import { Icon, contactLinks } from "./ui";

const getLenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.classList.add("menu-open");
    } else {
      lenis?.start();
      document.documentElement.classList.remove("menu-open");
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`hdr${scrolled ? " is-scrolled" : ""}`}>
        <div className="hdr__in">
          <a href="#top" className="brand" aria-label={`${site.name}, back to top`}>
            <span className="brand__mark" aria-hidden>
              L<span>S</span>
            </span>
            <span className="brand__name">{site.name}</span>
          </a>

          <nav className="hdr__nav" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hdr__right">
            <a className="btn btn--ink btn--sm" href="#contact">
              Let’s talk
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {[...nav, { label: "Contact", href: "#contact" }].map((n, i) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span className="mono">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <ul className="menu__foot" aria-label="Contact links">
          {contactLinks.map((l) => (
            <li key={l.label}>
              <a
                className="link-btn link-btn--night"
                href={l.href}
                tabIndex={open ? 0 : -1}
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <Icon name={l.icon} />
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
