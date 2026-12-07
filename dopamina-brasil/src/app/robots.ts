import type { MetadataRoute } from "next";
import { AI_CRAWLERS, SITE_URL } from "@/lib/seo";

const open = { allow: "/", disallow: ["/api/", "/relatorio"] };

// Buscadores e rastreadores de IA são bem-vindos: o conteúdo é público e quer ser citado.
// A API e o relatório interno ficam de fora; as páginas de busca usam noindex, por isso
// continuam rastreáveis (o robots.txt não pode esconder a tag).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", ...open }, ...AI_CRAWLERS.map(userAgent => ({ userAgent, ...open }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
