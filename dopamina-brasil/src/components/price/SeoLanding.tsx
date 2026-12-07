import { Suspense } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import studio from "@/components/studio.module.css";
import styles from "@/components/home.module.css";
import bf from "@/components/bf.module.css";
import SiteHeader from "@/components/price/SiteHeader";
import SiteFooter from "@/components/price/SiteFooter";
import SearchBox from "@/components/price/SearchBox";
import ThermometerGrid from "@/components/price/ThermometerGrid";
import { ThermometerSkeleton } from "@/components/price/Thermometer";
import { getThermometer, sortMaquiadoFirst, thermometerSourceNote, type ThermometerItem } from "@/lib/featured";
import { EVERGREEN } from "@/lib/events";
import { faqGraph, jsonLdString, ORGANIZATION_ID, SITE_URL, WEBSITE_ID, type Faq } from "@/lib/seo";

export type Landing = {
  path: string;
  eyebrow: string;
  title: string;
  titleSoft: string;
  lead: string;
  steps: { title: string; text: string }[];
  listTitle: string;
  /** "desconto" mostra primeiro os descontos reais; "maquiado" mostra primeiro os maquiados. */
  order: "desconto" | "maquiado";
  faq: Faq[];
  related: { href: string; label: string }[];
};

const DEAL_FIRST: Record<ThermometerItem["verdict"]["kind"], number> = { menor: 0, abaixo: 1, comum: 2, acima: 3, maquiado: 4, insuficiente: 5 };

async function Products({ order }: { order: Landing["order"] }) {
  const items = await getThermometer(null).catch(() => []);
  if (!items.length) return <p className={styles.footnote}>Não foi possível montar a lista agora. Pesquise um produto acima.</p>;
  const sorted = order === "maquiado" ? sortMaquiadoFirst(items) : [...items].sort((a, b) => DEAL_FIRST[a.verdict.kind] - DEAL_FIRST[b.verdict.kind]);
  return <>
    <ThermometerGrid items={sorted} limit={8} />
    <p className={styles.footnote}>{thermometerSourceNote(items)}</p>
  </>;
}

/** Página de entrada para uma intenção de busca: útil sozinha (busca, lista ao vivo, passo a passo e perguntas). */
export default function SeoLanding({ page }: { page: Landing }) {
  const url = `${SITE_URL}${page.path}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${page.title} ${page.titleSoft}`,
        description: page.lead,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: page.title, item: url },
        ],
      },
    ],
  };
  return <main className={studio.shell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(graph) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqGraph(page.faq, url)) }} />
    <div className={studio.wrap}>
      <SiteHeader />
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.kicker}>{page.eyebrow}</span>
          <h1 className={styles.title}>{page.title} <span>{page.titleSoft}</span></h1>
          <p className={styles.lead}>{page.lead}</p>
          <SearchBox placeholder="Ex.: iPhone 16 128GB ou link da loja" suggestions={EVERGREEN.suggestions} />
          <ul className={styles.trust}>
            {["Grátis e sem cadastro", "Histórico diário", "Nenhum veredito pago"].map(text => <li key={text}><Check size={16} color="var(--good)" strokeWidth={2.2} aria-hidden="true" />{text}</li>)}
          </ul>
        </div>
      </section>

      <section className={studio.strip} aria-label="Como funciona" style={{ marginTop: 48 }}>
        {page.steps.map((step, i) => <article key={step.title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}
      </section>

      <div className={styles.head}>
        <div><span className={styles.kicker}>Ao vivo · produtos muito buscados</span><h2>{page.listTitle}</h2></div>
      </div>
      <Suspense fallback={<ThermometerSkeleton count={8} />}><Products order={page.order} /></Suspense>

      <section className={bf.faq} aria-labelledby="perguntas" style={{ marginTop: 72 }}>
        <div className={studio.sectionHead} style={{ marginTop: 0 }}><div><span className={studio.eyebrow}>Perguntas frequentes</span><h2 id="perguntas">Dúvidas comuns.</h2></div></div>
        {page.faq.map(item => <details key={item.question} className={bf.faqItem}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>)}
      </section>

      <nav aria-label="Veja também" style={{ marginBottom: 56 }}>
        <span className={styles.kicker}>Veja também</span>
        <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "grid", gap: 10 }}>
          {page.related.map(link => <li key={link.href}><Link href={link.href} className={styles.more} style={{ marginTop: 0 }}>{link.label} →</Link></li>)}
        </ul>
      </nav>
      <SiteFooter />
    </div>
  </main>;
}
