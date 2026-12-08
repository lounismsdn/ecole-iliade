"use client";

import { useEffect } from "react";

/**
 * On the homepage the header sits on the photo. Once the visitor scrolls,
 * it turns back into the white bar (styles in home.css, keyed on data-scrolled).
 */
export function HeaderState() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => root.toggleAttribute("data-scrolled", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      root.removeAttribute("data-scrolled");
    };
  }, []);
  return null;
}
