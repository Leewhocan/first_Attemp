"use client";

import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Result from "./components/Result";
import Program from "./components/Program";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  useEffect(() => {
    // Добавляем класс JS для активации анимаций
    document.documentElement.classList.add("js");

    // Плавный скролл для всех якорных ссылок
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#" || href.length < 2) return;

      const element = document.querySelector(href);
      if (!element) return;

      e.preventDefault();
      const header = document.getElementById("header");
      const offset = header ? header.offsetHeight + 12 : 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: top < 0 ? 0 : top,
        behavior: "smooth",
      });

      // Обновляем URL без прыжка
      if (history.replaceState) {
        history.replaceState(null, "", href);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Intersection Observer для анимаций появления
    const revealItems = document.querySelectorAll(".reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const delay = getComputedStyle(el)
              .getPropertyValue("--delay")
              .trim();
            if (delay) el.style.transitionDelay = delay;
            el.classList.add("is-visible");
            observer.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
      );

      revealItems.forEach((el) => observer.observe(el));

      return () => {
        observer.disconnect();
        document.removeEventListener("click", handleAnchorClick);
      };
    } else {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return () => {
        document.removeEventListener("click", handleAnchorClick);
      };
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к основному содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Skills />
        <Result />
        <Program />
        <Cta />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
