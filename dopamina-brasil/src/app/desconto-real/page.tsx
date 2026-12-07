import type { Metadata } from "next";
import SeoLanding from "@/components/price/SeoLanding";
import { DESCONTO } from "@/lib/landings";

export const revalidate = 1800;

const META = {
  title: "Desconto real ou falso? Verifique o desconto antes de comprar | Dopamina",
  description: "Busque descontos de verdade: cole o link da promoção e veja se o preço está abaixo do que o produto costuma custar. Identifica desconto maquiado com regras públicas.",
};

export const metadata: Metadata = {
  title: { absolute: META.title },
  description: META.description,
  alternates: { canonical: DESCONTO.path },
  openGraph: { title: META.title, description: META.description, url: DESCONTO.path, type: "website", locale: "pt_BR" },
};

export default function Page() {
  return <SeoLanding page={DESCONTO} />;
}
