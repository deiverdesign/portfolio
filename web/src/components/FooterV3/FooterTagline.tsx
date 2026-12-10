"use client";

import { useEffect, useRef } from "react";
import styles from "./FooterV3.module.css";
import { FOOTER_DESIGN_PATH } from "./footer-design-path";

/** Figma 2766:4773, exported text positions in a shared 1348 × 501 grid. */
export function FooterTagline({ text }: { text: string }) {
  const supportRef = useRef<SVGTextElement>(null);
  const [, ...rest] = text.trim().split(/\s+/);
  const support = rest.join("  ").toUpperCase();

  useEffect(() => {
    let disposed = false;
    const fitTranslation = () => {
      const line = supportRef.current;
      if (disposed || !line) return;
      line.style.removeProperty("font-size");
      const width = line.getComputedTextLength();
      // Preserve the Figma size in English; shrink longer translations only.
      const available = 1348 - 2 * 26.9321;
      if (width > available) line.style.fontSize = `${107 * available / width}px`;
    };
    void document.fonts.ready.then(fitTranslation);
    document.fonts.addEventListener("loadingdone", fitTranslation);
    return () => {
      disposed = true;
      document.fonts.removeEventListener("loadingdone", fitTranslation);
    };
  }, [support]);

  return (
    <svg
      className={styles.tagline}
      viewBox="0 0 1348 501"
      width="1348"
      height="501"
      role="img"
      aria-label={text}
    >
      <path d={FOOTER_DESIGN_PATH} className={styles.taglineDesign} />
      <text
        ref={supportRef}
        x="674"
        y="456.001"
        textAnchor="middle"
        xmlSpace="preserve"
        className={styles.taglineRest}
      >
        {support}
      </text>
    </svg>
  );
}
