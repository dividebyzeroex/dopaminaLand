import type { Metadata } from "next";
import SeoLanding from "@/components/price/SeoLanding";
import { BUSCADOR } from "@/lib/landings";

export const revalidate = 1800;

const META = {
  title: "Buscador de preços com histórico: compare lojas | Dopamina",
  description: "Busca de preços grátis: compare o menor preço entre lojas como Amazon, Mercado Livre, Magalu e KaBuM!, veja o histórico e descubra se o desconto é real.",
};

export const metadata: Metadata = {
  title: { absolute: META.title },
  description: META.description,
  alternates: { canonical: BUSCADOR.path },
  openGraph: { title: META.title, description: META.description, url: BUSCADOR.path, type: "website", locale: "pt_BR" },
};

export default function Page() {
  return <SeoLanding page={BUSCADOR} />;
}
