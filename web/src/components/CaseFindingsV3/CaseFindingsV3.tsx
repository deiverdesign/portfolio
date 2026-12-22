import { EyebrowV3 } from "@/components/EyebrowV3/EyebrowV3";
import { MotionReveal } from "@/components/MotionReveal/MotionReveal";
import styles from "./CaseFindingsV3.module.css";

export interface CaseFindingsV3Item {
  /** O que ouvimos (a frase inteira; a 1ª frase vira o destaque). */
  heard: string;
  /** O que isso mudou no produto. */
  changed: string;
}

export interface CaseFindingsV3Props {
  eyebrow: string;
  title: string;
  body: string;
  /** Parágrafo opcional sobre quem fez o quê. */
  contribution?: string;
  heardLabel: string;
  changedLabel: string;
  items: CaseFindingsV3Item[];
}

/**
 * Seção "Research" do case Intuit: achados da pesquisa, cada um ligado ao
 * que mudou no produto. Vem ANTES das decisões, para o leitor ver a
 * evidência antes da escolha.
 */
export function CaseFindingsV3({ eyebrow, title, body, contribution, heardLabel, changedLabel, items }: CaseFindingsV3Props) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <EyebrowV3>{eyebrow}</EyebrowV3>
          <MotionReveal as="h2" className={styles.title} delayMs={80}>
            {title}
          </MotionReveal>
          <MotionReveal as="p" className={styles.body} delayMs={140}>
            {body}
          </MotionReveal>
          {contribution && (
            <MotionReveal as="p" className={styles.contribution} delayMs={200}>
              {contribution}
            </MotionReveal>
          )}
        </header>
        <ul className={styles.list}>
          {items.map((item, index) => {
            // A 1ª frase do achado é o título do bloco; o resto é o detalhe.
            const [lead, ...rest] = item.heard.split(/(?<=\.)\s+/);
            return (
              <MotionReveal as="li" className={styles.item} key={lead} delayMs={index * 80} offsetPx={40}>
                <div className={styles.heard}>
                  <span className={styles.label}>{heardLabel}</span>
                  <h3 className={styles.lead}>{lead}</h3>
                  {rest.length > 0 && <p className={styles.value}>{rest.join(" ")}</p>}
                </div>
                <div className={styles.changed}>
                  <span className={styles.label}>{changedLabel}</span>
                  <p className={styles.value}>{item.changed}</p>
                </div>
              </MotionReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
