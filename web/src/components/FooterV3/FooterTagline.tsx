"use client";

import { useEffect, useRef } from "react";
import styles from "./FooterV3.module.css";

/** Fit real type to the grid, preserving the font's proportions in both locales. */
export function FooterTagline({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [design, ...rest] = text.split(" ");

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let disposed = false;

    const fit = () => {
      if (disposed || !container.clientWidth) return;
      for (const line of container.children) {
        const element = line as HTMLElement;
        const content = element.firstElementChild as HTMLElement;
        element.style.removeProperty("font-size");
        const size = parseFloat(getComputedStyle(element).fontSize);
        const width = content.getBoundingClientRect().width;
        if (width) element.style.fontSize = `${size * container.clientWidth / width}px`;
      }
    };

    const observer = new ResizeObserver(fit);
    observer.observe(container);
    void document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);

    return () => {
      disposed = true;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [text]);

  return (
    <p ref={ref} className={styles.tagline}>
      <span className={styles.taglineDesign}>
        <span className={styles.taglineText}>{design}</span>
      </span>{" "}
      <span className={styles.taglineRest}>
        <span className={styles.taglineText}>{rest.join(" ")}</span>
      </span>
    </p>
  );
}
