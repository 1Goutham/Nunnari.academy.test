"use client";

import { useEffect } from "react";

/** Moves the footer wordmark's spotlight with the pointer (hover devices only; still under reduced motion). */
export default function FooterLight() {
  useEffect(() => {
    const ft = document.querySelector<HTMLElement>(".ft");
    const mark = ft?.querySelector<HTMLElement>(".ft__mark");
    if (!ft || !mark || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    let raf = 0, x = 50, y = 50;
    const paint = () => { raf = 0; mark.style.setProperty("--mx", `${x}%`); mark.style.setProperty("--my", `${y}%`); };
    const move = (e: PointerEvent) => {
      const r = mark.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * 100; y = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    ft.addEventListener("pointermove", move);
    return () => { ft.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
