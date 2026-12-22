import { EyebrowV3 } from "@/components/EyebrowV3/EyebrowV3";
import { MotionReveal } from "@/components/MotionReveal/MotionReveal";
import styles from "./CaseCultureV3.module.css";

export interface CaseCultureV3Item {
  title: string;
  context?: string[];
  body: string;
}

export interface CaseCultureV3Props {
  eyebrow: string;
  title: string;
  intro: string;
  contextLabel: string;
  items: CaseCultureV3Item[];
}

/**
 * Seção só da versão em português do case Intuit: explica instituições e
 * hábitos dos EUA (blocos "Contexto EUA") e mostra o cuidado cultural do
 * discovery fora de casa.
 */
export function CaseCultureV3({ eyebrow, title, intro, contextLabel, items }: CaseCultureV3Props) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <EyebrowV3>{eyebrow}</EyebrowV3>
          <MotionReveal as="h2" className={styles.title} delayMs={80}>
            {title}
          </MotionReveal>
          <MotionReveal as="p" className={styles.intro} delayMs={140}>
            {intro}
          </MotionReveal>
        </header>
        <ul className={styles.list}>
          {items.map((item, index) => (
            <MotionReveal as="li" className={styles.item} key={item.title} delayMs={index * 60} offsetPx={40}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <div className={styles.itemBody}>
                {item.context?.map((paragraph) => (
                  <blockquote className={styles.context} key={paragraph}>
                    <span className={styles.label}>{contextLabel}</span>
                    <p>{paragraph}</p>
                  </blockquote>
                ))}
                <p className={styles.text}>{item.body}</p>
              </div>
            </MotionReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
