import { EyebrowV3 } from "@/components/EyebrowV3/EyebrowV3";
import { IconV3 } from "@/components/IconV3/IconV3";
import { MotionReveal } from "@/components/MotionReveal/MotionReveal";
import styles from "./CaseOpenQuestionsV3.module.css";

export interface CaseOpenQuestionsV3Props {
  eyebrow: string;
  title: string;
  items: string[];
}

/** Lista curta do que a pesquisa não resolveu. Fica entre Outcome e Reflection. */
export function CaseOpenQuestionsV3({ eyebrow, title, items }: CaseOpenQuestionsV3Props) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <EyebrowV3>{eyebrow}</EyebrowV3>
          <MotionReveal as="h2" className={styles.title} delayMs={80}>
            {title}
          </MotionReveal>
        </header>
        <ul className={styles.list}>
          {items.map((item, index) => (
            <MotionReveal as="li" key={item} className={styles.item} delayMs={index * 80}>
              <IconV3 name="octagon-alert-2" size={18} className={styles.icon} />
              <span>{item}</span>
            </MotionReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
