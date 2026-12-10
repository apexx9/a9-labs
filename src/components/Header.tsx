"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Focus Areas", href: "#focus" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "X", href: "#", icon: "fa-brands fa-x-twitter" },
  { label: "LinkedIn", href: "#", icon: "fa-brands fa-linkedin-in" },
  { label: "GitHub", href: "#", icon: "fa-brands fa-github" },
  { label: "Email", href: "#contact", icon: "fa-solid fa-envelope" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header gsap-header">
      <div className="logo">A9Labs</div>

      <nav className="site-nav" aria-label="Primary">
        {links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="invest-btn header-cta">
        Partner With Us <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      <div className={`mobile-menu-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />

      <aside id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-top">
          <span className="mobile-menu-label">Menu</span>
        </div>

        <nav className="mobile-nav" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav-index" aria-hidden="true">/</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu-footer">
          <a href="#contact" className="mobile-cta" onClick={() => setOpen(false)}>
            Partner With Us <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
          <div className="mobile-menu-socials" aria-label="Social links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} onClick={() => setOpen(false)}>
                <i className={link.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
          <p className="mobile-menu-note">Engineering Intelligent Systems</p>
        </div>
      </aside>
    </header>
  );
}
