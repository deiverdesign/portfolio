import { FooterV3 } from "@/components/FooterV3/FooterV3";
import { ButtonV3 } from "@/components/ButtonV3/ButtonV3";
import { IconV3 } from "@/components/IconV3/IconV3";
import { NavBarV3 } from "@/components/NavBarV3/NavBarV3";
import { RESUME_HREF, type Locale } from "@/components/NavBar/constants";
import { getCopy } from "@/content/site-copy";
import styles from "./visual-brand-work.module.css";

type Image = {
  src: string;
  alt: string;
  className: string;
  width: number;
  height: number;
};

type Project = {
  title: string;
  year: string;
  disciplines: string;
  href: string;
  sourceLabel: string;
  images: Image[];
};

/*
 * Original, uncropped source files live in public/images/visual-brand-work.
 * Behance module URLs are kept here so CSS framing can be traced without
 * altering the originals:
 * - Ervas Finas: modules 190260393 + 190436683 (published 2015-09-13)
 * - Mansano: project modules from gallery 29478203 (published 2015)
 * - Bainha: project modules from gallery 6262865 (published 2012-12-10)
 * - Evidence: project module from gallery 20023437 (published 2014-09-24)
 */
const projects: Project[] = [
  {
    title: "Ervas Finas",
    year: "2015",
    disciplines: "Identity · Art direction · Photography · Menu · Stationery · Website",
    href: "https://www.behance.net/gallery/29488179/ERVAS-FINAS-CONGELADOS-Branding-e-Website",
    sourceLabel: "View original case on Behance",
    images: [
      {
        src: "/images/visual-brand-work/ervas-finas-branding.png",
        alt: "Ervas Finas brand mark arranged with pasta, tomato sauce and kitchen tools.",
        className: "ervasHero",
        width: 1400,
        height: 1666,
      },
      {
        src: "/images/visual-brand-work/ervas-finas-photography.png",
        alt: "Ervas Finas food photography and branded print applications.",
        className: "ervasDetail",
        width: 1400,
        height: 1662,
      },
    ],
  },
  {
    title: "Mansano Fotografia",
    year: "2015",
    disciplines: "Visual identity · Typography · Colour · Icons · Pattern · Applications",
    href: "https://www.behance.net/gallery/29478203/MANSANO-FOTOGRAFIA-Projeto-de-Branding",
    sourceLabel: "View original case on Behance",
    images: [
      {
        src: "/images/visual-brand-work/mansano-brand-system.jpg",
        alt: "Mansano Fotografia brand mark and wordmark on a blurred plum and rose background.",
        className: "mansanoSystem",
        width: 1400,
        height: 1094,
      },
      {
        src: "/images/visual-brand-work/mansano-folio-source.png",
        alt: "Mansano monogram embossed on a leather folio.",
        className: "mansanoApplications",
        width: 1402,
        height: 1217,
      },
      {
        src: "/images/visual-brand-work/mansano-stationery-source.png",
        alt: "Mansano stationery, business cards and a wax seal bearing the monogram.",
        className: "mansanoStationery",
        width: 1402,
        height: 771,
      },
    ],
  },
  {
    title: "Bainha Zine — Issue 4",
    year: "2012",
    disciplines: "Editorial design · Art direction · Graphic design",
    href: "https://www.behance.net/gallery/6262865/Bainha-Zine-4",
    sourceLabel: "View original case on Behance",
    images: [
      {
        src: "/images/visual-brand-work/bainha-cover.jpg",
        alt: "Bainha Zine Issue 4 cover presented over a field of branded cards.",
        className: "bainhaCover",
        width: 1024,
        height: 677,
      },
      {
        src: "/images/visual-brand-work/bainha-editorial-culture.jpg",
        alt: "Bainha Zine editorial spread with yellow, black and red typographic layout.",
        className: "bainhaCulture",
        width: 600,
        height: 357,
      },
      {
        src: "/images/visual-brand-work/bainha-editorial-fashion.jpg",
        alt: "Bainha Zine fashion editorial spread featuring a red typographic band.",
        className: "bainhaFashion",
        width: 600,
        height: 357,
      },
    ],
  },
  {
    title: "Evidence",
    year: "2014",
    disciplines: "Branding · Website",
    href: "https://www.behance.net/gallery/20023437/EVIDENCE-Encadernacao",
    sourceLabel: "View original case on Behance",
    images: [
      {
        src: "/images/visual-brand-work/evidence-website.jpg",
        alt: "Evidence branding shown in a responsive website presentation on a tablet.",
        className: "evidence",
        width: 953,
        height: 686,
      },
    ],
  },
];

const bookProject: Project = {
  title: "Give Us This Day Our Daily Lie",
  year: "Current",
  disciplines: "Writing · Art direction · Interaction · Web",
  href: "https://enquantodurarafe.com.br",
  sourceLabel: "Visit the live experience",
  images: [
    {
      src: "/images/v3/cases/enquanto-durar-a-fe/hero-1440.webp",
      alt: "Cinematic hillside scene from the interactive book experience Give Us This Day Our Daily Lie.",
      className: "bookHero",
      width: 1440,
      height: 527,
    },
  ],
};

function ProjectSection({ project }: { project: Project }) {
  return (
    <section className={styles.project} aria-labelledby={`${project.title}-heading`}>
      <div className={styles.projectMeta}>
        <div>
          <h2 id={`${project.title}-heading`}>{project.title}</h2>
          <p>{project.year} · {project.disciplines}</p>
        </div>
        <ButtonV3 variant="tertiary" size="medium" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.sourceLabel}: ${project.title}`}>
          {project.sourceLabel}
          <IconV3 name="external-link" size={16} />
        </ButtonV3>
      </div>
      <div className={`${styles.gallery} ${styles[`gallery${project.images.length}`]} ${project.title === "Mansano Fotografia" ? styles.mansanoGallery : ""}`}>
        {project.images.map((image) => (
          <figure key={image.src} className={`${styles.frame} ${styles[image.className]}`}>
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={image.className === "ervasHero" ? "eager" : "lazy"}
              fetchPriority={image.className === "ervasHero" ? "high" : "auto"}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

export function VisualBrandWorkContent({ locale }: { locale: Locale }) {
  const otherLocaleHref = locale === "pt" ? "/visual-brand-work" : "/pt/visual-brand-work";
  const home = locale === "pt" ? "/pt" : "/";
  const about = locale === "pt" ? "/pt/sobre" : "/about";
  const links = [
    { label: getCopy(locale, "shared.nav.home"), href: home },
    { label: getCopy(locale, "shared.nav.about"), href: about },
    { label: getCopy(locale, "shared.nav.contact"), href: home + "#contact" },
    { label: getCopy(locale, "shared.nav.resume"), href: RESUME_HREF[locale] },
  ];

  return (
    <>
      <NavBarV3 context="light" locale={locale} identityHref={home} languageHref={otherLocaleHref} links={links} />
      <main className={styles.main}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>SELECTED ARCHIVE</span>
          <h1>Visual &amp; Brand Work</h1>
          <p>A selection of identity, editorial and web work — collected as visual studies rather than full case studies.</p>
        </header>

        <ProjectSection project={projects[0]} />
        <ProjectSection project={projects[1]} />
        <ProjectSection project={projects[2]} />
        <ProjectSection project={projects[3]} />

        <section className={`${styles.project} ${styles.currentWork}`} aria-labelledby="current-work-heading">
          <div className={styles.projectMeta}>
            <div>
              <span className={styles.eyebrow}>CONTINUING THE THREAD</span>
              <h2 id="current-work-heading">{bookProject.title}</h2>
              <p>{bookProject.year} · {bookProject.disciplines}</p>
            </div>
            <ButtonV3 variant="tertiary" size="medium" href={bookProject.href} target="_blank" rel="noreferrer" aria-label={`${bookProject.sourceLabel}: ${bookProject.title}`}>
              {bookProject.sourceLabel}
              <IconV3 name="external-link" size={16} />
            </ButtonV3>
          </div>
          <div className={`${styles.gallery} ${styles.gallery1}`}>
            {bookProject.images.map((image) => (
              <figure key={image.src} className={`${styles.frame} ${styles[image.className]}`}>
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>
      </main>
      <FooterV3 locale={locale} homeHref={home} aboutHref={about} resumeHref={RESUME_HREF[locale]} linkedinHref="https://linkedin.com/in/deiverbrito" />
    </>
  );
}
