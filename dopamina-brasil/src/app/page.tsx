import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import studio from "@/components/studio.module.css";
import styles from "@/components/home.module.css";
import SiteHeader from "@/components/price/SiteHeader";
import SiteFooter from "@/components/price/SiteFooter";
import SearchBox from "@/components/price/SearchBox";
import MyList from "@/components/list/MyList";
import VerdictBadge from "@/components/price/VerdictBadge";
import HeroExample, { pickExample } from "@/components/price/HeroExample";
import HeroArt from "@/components/price/HeroArt";
import ThermometerGrid from "@/components/price/ThermometerGrid";
import { ThermometerSkeleton } from "@/components/price/Thermometer";
import { getThermometer, sortMaquiadoFirst, thermometerSourceNote } from "@/lib/featured";
import { activeEvent, eventLabel, EVERGREEN, type EventId } from "@/lib/events";
import { jsonLdString, siteGraph } from "@/lib/seo";

export const revalidate = 1800;

// A home é a página canônica da marca: descreve o site e declara a busca interna.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

async function Example({ eventId, eventName }: { eventId: EventId | null; eventName?: string }) {
  const items = await getThermometer(eventId).catch(() => []);
  const item = items.length ? pickExample(items) : null;
  return item ? <HeroExample item={item} eventName={eventName} /> : null;
}

async function Thermometer({ eventId, href }: { eventId: EventId | null; href: string }) {
  const items = await getThermometer(eventId).catch(() => []);
  if (!items.length) return <p className={styles.footnote}>Não foi possível montar o termômetro agora. Pesquise um produto acima.</p>;
  return <>
    <ThermometerGrid items={sortMaquiadoFirst(items)} limit={8} />
    <p className={styles.footnote}>
      {thermometerSourceNote(items)}{" · "}
      <Link href={href} style={{ color: "inherit" }}>Ver todos os {items.length} produtos</Link>
    </p>
  </>;
}

export default function HomePage() {
  // A home se personaliza sozinha para a data comercial em campanha (ou um texto padrão fora delas).
  const live = activeEvent();
  const event = live?.event ?? null;
  const copy = event?.copy ?? EVERGREEN;
  const eventHref = event ? `/datas/${event.slug}` : "/datas";
  return <main className={studio.shell} style={{ "--accent": event?.accent ?? EVERGREEN.accent } as CSSProperties}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(siteGraph()) }} />
    <div className={studio.wrap}>
      <SiteHeader />

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <Link href={eventHref} className={styles.pill}><span className={styles.pillDot} aria-hidden="true" />{live ? eventLabel(live) : "Buscador de preços · histórico · veredito honesto"}</Link>
          <h1 className={styles.title}>{copy.title} <span>{copy.titleSoft}</span></h1>
          <p className={styles.lead}>{copy.lead}</p>
          <div id="busca"><SearchBox placeholder="Ex.: PlayStation 5 Slim ou link da loja" suggestions={event?.suggestions ?? EVERGREEN.suggestions} /></div>
          <ul className={styles.trust}>
            {["Histórico diário de 40 dias", "Regras abertas", "Nenhum veredito pago"].map(text => <li key={text}><Check size={16} color="var(--good)" strokeWidth={2.2} aria-hidden="true" />{text}</li>)}
          </ul>
        </div>
        <HeroArt />
      </section>

      {/* Quem já salvou algo vê primeiro o que mudou na própria lista. */}
      <MyList compact />

      <div className={`${styles.head} ${styles.headTight}`} id="termometro">
        <div><span className={styles.kicker}>Termômetro · o que está sendo procurado agora</span><h2>{copy.thermometerTitle}</h2></div>
      </div>
      <Suspense fallback={<ThermometerSkeleton count={8} />}><Thermometer eventId={event?.id ?? null} href={eventHref} /></Suspense>

      <div className={styles.head}>
        <div><span className={styles.kicker}>Na prática</span><h2>O veredito, na prática.</h2></div>
      </div>
      <div className={styles.practice}>
        <Suspense fallback={<div className={styles.example} aria-hidden="true" style={{ minHeight: 420 }} />}><Example eventId={event?.id ?? null} eventName={event?.name} /></Suspense>
        <div className={styles.practiceSide} id="regras">
          <h3 className={styles.sideTitle}>Como julgamos, sem letra miúda.</h3>
          <section className={styles.rules}>
            <div className={styles.rule}><VerdictBadge tone="good" label="Desconto real" /><p>No menor preço do período e pelo menos 3% abaixo do preço típico (mediana).</p></div>
            <div className={styles.rule}><VerdictBadge tone="bad" label="Desconto maquiado" /><p>Subiu 8% ou mais nas duas semanas anteriores e hoje só voltou ao patamar normal.</p></div>
            <div className={styles.rule}><VerdictBadge tone="warn" label="Acima do normal" /><p>Pelo menos 5% acima do preço típico. Vale esperar ou procurar outra loja.</p></div>
          </section>
          <Link href="/metodologia" className={styles.more}>Ver as 6 regras e a fonte dos dados →</Link>
        </div>
      </div>


      <section className={styles.cta}>
        <div>
          <h2>Viu uma oferta?<br />Cole o link antes de pagar.</h2>
          <p>Funciona com links de Amazon, Mercado Livre, Magalu, KaBuM! e outras lojas.</p>
        </div>
        <div className={styles.ctaSearch}><SearchBox id="cta-search" placeholder="https://loja.com.br/produto…" /></div>
      </section>
      <SiteFooter />
    </div>
  </main>;
}
