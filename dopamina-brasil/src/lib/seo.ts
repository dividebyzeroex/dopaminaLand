import { VERDICT_RULES, MIN_DAYS } from "./price-verdict";

export const SITE_URL = "https://www.dopaminado.com.br";
export const SITE_NAME = "Dopamina";
export const SITE_TAGLINE = "Histórico de preços e veredito honesto: o desconto é real ou maquiado?";

/** Texto curto e citável que descreve o site. Mesmo texto no llms.txt, na home e nos dados estruturados. */
export const SITE_SUMMARY =
  "O Dopamina mostra o histórico de preços de produtos vendidos no Brasil e diz, com regras públicas, se o desconto de hoje é real, comum ou maquiado. É gratuito, não tem links de afiliado, não vende posicionamento e nenhum veredito é pago.";

/** Serializa JSON-LD de forma segura para uso em <script>. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Organização + site com busca interna (SearchAction), para a home. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: ["Dopaminado", "Dopamina Brasil"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
        description: SITE_SUMMARY,
        sameAs: ["https://www.instagram.com/br.dopamina/", "https://www.tiktok.com/@br.dopamina"],
        knowsAbout: ["histórico de preços", "Black Friday", "desconto real", "maquiagem de preço", "comparação de preços"],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_TAGLINE,
        inLanguage: "pt-BR",
        publisher: { "@id": ORGANIZATION_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/busca?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export type Faq = { question: string; answer: string };

/** Perguntas da página de metodologia. As mesmas aparecem visíveis na página e no JSON-LD. */
export const METHODOLOGY_FAQ: Faq[] = [
  {
    question: "Como o Dopamina decide se um desconto é real?",
    answer: `Comparamos o menor preço de hoje, entre todas as lojas que vendem o mesmo modelo, com o histórico do próprio produto. Um desconto é real quando o preço é igual ou menor que o mínimo do período e está pelo menos 3% abaixo da mediana. Com pelo menos 5% abaixo da mediana, dizemos "abaixo do normal".`,
  },
  {
    question: "O que é preço típico?",
    answer: "É a mediana dos menores preços diários do período. A mediana ignora picos isolados e representa o valor que o produto costuma custar, ao contrário da média, que um único dia caro ou barato distorce.",
  },
  {
    question: "O que é desconto maquiado?",
    answer: `É quando, nas duas semanas anteriores, o preço subiu 8% ou mais acima do patamar normal e hoje voltou para perto dele. O "desconto" anunciado apenas desfaz o aumento. Se o preço de hoje está igual ao que o produto custava antes da alta, não houve economia.`,
  },
  {
    question: "Quantos dias de histórico são necessários para um veredito?",
    answer: `No mínimo ${MIN_DAYS} dias de preços registrados. Com menos que isso, o Dopamina diz que não dá para afirmar se há desconto, em vez de arriscar um palpite.`,
  },
  {
    question: "De onde vêm os preços?",
    answer: "De páginas públicas do Buscapé, consultadas e guardadas dia a dia. Cada página mostra a data e a hora da consulta. Frete, cupom e cashback não entram no cálculo, então confira o valor final na loja.",
  },
  {
    question: "O Dopamina ganha dinheiro com as lojas?",
    answer: "Não. O Dopamina não usa links de afiliado, não vende destaque e não recebe para mudar um veredito. As regras são as mesmas para todos os produtos e datas.",
  },
];

export function faqGraph(faqs: Faq[], pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: "pt-BR",
    mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** Regras do veredito em texto corrido, para llms.txt. */
export function verdictRulesText(): string {
  return VERDICT_RULES.map(r => `- ${r.label}: ${r.rule}`).join("\n");
}

/** Rastreadores de IA que o site deseja receber (busca e resposta), além dos buscadores tradicionais. */
export const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended",
  "CCBot", "cohere-ai", "Bytespider", "meta-externalagent", "Amazonbot", "DuckAssistBot", "YouBot", "MistralAI-User",
];
