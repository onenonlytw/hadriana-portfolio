"use client";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav${open ? " open" : ""}`} id="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          HNP<span className="dot">.</span>
        </a>
        <nav className="nav__links">
          <a href="#about">About</a>
          <a href="#featured">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="nav__cta">
          Let&apos;s talk
        </a>
        <button
          className="nav__burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <nav className="nav__mobile">
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#featured" onClick={() => setOpen(false)}>Projects</a>
        <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
    </header>
  );
}
