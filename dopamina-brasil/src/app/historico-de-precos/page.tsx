import type { Metadata } from "next";
import SeoLanding from "@/components/price/SeoLanding";
import { HISTORICO } from "@/lib/landings";

export const revalidate = 1800;

const META = {
  title: "Histórico de preços de qualquer produto: gráfico dia a dia | Dopamina",
  description: "Veja o histórico de preços de qualquer produto: gráfico dia a dia, menor preço do período e preço típico. Descubra se vale comprar hoje. Grátis e sem cadastro.",
};

export const metadata: Metadata = {
  title: { absolute: META.title },
  description: META.description,
  alternates: { canonical: HISTORICO.path },
  openGraph: { title: META.title, description: META.description, url: HISTORICO.path, type: "website", locale: "pt_BR" },
};

export default function Page() {
  return <SeoLanding page={HISTORICO} />;
}
