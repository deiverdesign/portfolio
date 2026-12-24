import type { Metadata } from "next";
import { VisualBrandWorkContent } from "../../_shared/VisualBrandWorkContent";

export const metadata: Metadata = {
  title: "Visual & Brand Work — Deiver Brito",
  description: "A selected archive of visual identity, editorial design, art direction and web work by Deiver Brito.",
  alternates: { languages: { "pt-BR": "/pt/visual-brand-work", en: "/visual-brand-work" } },
};

export default function PtVisualBrandWorkPage() {
  return <VisualBrandWorkContent locale="pt" />;
}
