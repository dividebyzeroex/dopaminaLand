import Link from 'next/link';
import blogData from '@/data/blog-posts.json';
import type { Metadata } from 'next';
import studio from '@/components/studio.module.css';
import SiteHeader from '@/components/price/SiteHeader';
import SiteFooter from '@/components/price/SiteFooter';

export const metadata: Metadata = {
  title: 'Guias: como saber se um desconto é real',
  description: 'Guias práticos do Dopamina para conferir se um desconto é real: histórico de preços, preço típico, desconto maquiado e como comparar lojas.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <main className={studio.shell}>
    <div className={studio.wrap}>
    <SiteHeader />
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-neon mb-4">
          🔎 Guias de preço
        </span>
        <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black text-foreground">
          Guias do <span className="gradient-text">Dopamina</span>
        </h1>
        <p className="mt-3 text-base text-muted max-w-lg mx-auto">
          Como saber se um desconto é real, o que é preço típico e como comparar lojas antes de comprar.
        </p>
      </div>

      <div className="space-y-6">
        {blogData.posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col sm:flex-row gap-6 rounded-2xl border border-border bg-card p-6 transition hover:border-neon/30 hover:shadow-lg hover:shadow-neon/5"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-surface text-4xl sm:h-24 sm:w-24">
              {post.image}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-xs text-muted mb-2">
                <time>{new Date(post.date).toLocaleDateString('pt-BR')}</time>
                <span>•</span>
                <span>{post.readTime} de leitura</span>
              </div>
              <h2 className="font-[var(--font-display)] text-xl font-black text-foreground group-hover:text-neon transition line-clamp-2">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-muted line-clamp-2">{post.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-surface border border-border px-2.5 py-1 text-[10px] font-bold text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
    <SiteFooter />
    </div>
    </main>
  );
}
