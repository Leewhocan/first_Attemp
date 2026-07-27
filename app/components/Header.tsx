"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform =
          "scaleX(" + (max > 0 ? y / max : 0) + ")";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        document.getElementById("burger")?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.classList.toggle("is-locked", isOpen);
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header
      className={`header ${isScrolled ? "is-scrolled" : ""}`}
      id="header"
      ref={headerRef}
    >
      <div className="container header__bar">
        <a
          className="logo"
          href="#top"
          aria-label="AI-Driven Analyst — на главную"
        >
          <span className="logo__mark" aria-hidden="true">
            AI
          </span>
          <span className="logo__text">
            AI-Driven Analyst
            <small>от промпта до агента</small>
          </span>
        </a>

        <nav
          className={`nav ${isOpen ? "is-open" : ""}`}
          id="nav"
          aria-label="Основная навигация"
        >
          <a
            className="nav__link"
            href="#skills"
            onClick={() => setIsOpen(false)}
          >
            Навыки
          </a>
          <a
            className="nav__link"
            href="#result"
            onClick={() => setIsOpen(false)}
          >
            Результат
          </a>
          <a
            className="nav__link"
            href="#program"
            onClick={() => setIsOpen(false)}
          >
            Программа
          </a>
          <a
            className="btn btn--primary btn--sm nav__cta"
            href="#signup"
            onClick={() => setIsOpen(false)}
          >
            Записаться на курс
          </a>
        </nav>

        <a className="btn btn--primary btn--sm header__cta" href="#signup">
          Записаться на курс
        </a>

        <button
          className="burger"
          id="burger"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav"
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          onClick={toggleMenu}
        >
          <span className="burger__box" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
      <div
        className="progress"
        id="progress"
        ref={progressRef}
        role="presentation"
      ></div>
    </header>
  );
}
