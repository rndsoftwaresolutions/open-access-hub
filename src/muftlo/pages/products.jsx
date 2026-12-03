import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "@/muftlo/next/link";
import ProductVector from "@/muftlo/Products/ProductVectors";
import { useSiteContent, usePageSection } from "@/muftlo/SiteContent";
import { GridVector, SquiggleVector } from "@/muftlo/ui/vectors";

const steps = [
  ["Book a demo", "See the product with your own workflow in a 30-minute call."],
  ["We set it up", "Our team imports your data and configures everything for you."],
  ["Your team goes live", "Training, support and updates from the R&D crew, always."],
];

export default function ProductsPage() {
  const { products } = useSiteContent();
  const { content } = usePageSection("products", "header");
  return (
    <main className="bg-brand-cream text-brand-navy">
      <section className="relative overflow-hidden px-6 pb-20 pt-32 md:px-8 md:pt-40">
        <GridVector className="pointer-events-none absolute right-0 top-20 h-96 w-96 text-brand-navy/10" />
        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]"><span className="size-2 rounded-full bg-brand-orange" />R&D Products · {products.length} live</p>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold leading-[0.92] tracking-tight">
            Software that <span className="relative inline-block italic text-brand-orange">runs<SquiggleVector className="absolute -bottom-3 left-0 h-5 w-full" /></span> your business.
          </h1>
          <div className="mt-10 grid gap-8 border-t border-brand-navy/15 pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl font-serif text-lg leading-8 text-brand-navy/70 md:text-xl">Ready-made tools built by R&D Software Solutions for billing, agencies and team communication — each one set up, trained and supported by our team.</p>
            <div className="flex gap-3">{products.slice(0, 3).map((p) => <span key={p.slug} className="grid size-16 place-items-center rounded-2xl border border-brand-navy/10 bg-white shadow-sm"><ProductVector kind={p.vector} className="size-11" /></span>)}</div>
          </div>
        </div>
      </section>

      <section id="all-products" className="scroll-mt-24 px-6 pb-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">{content.eyebrow}</p><h2 className="mt-3 font-display text-4xl md:text-6xl">{content.title}</h2></div>
            <p className="max-w-sm text-sm leading-7 text-brand-navy/60">{content.description}</p>
          </div>
          <div className="space-y-8">
            {products.map((product, index) => (
              <motion.article key={product.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className={`group grid overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-white lg:grid-cols-2 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative min-h-72 overflow-hidden">
                  <img src={product.cover} alt={`${product.name} in use`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-navy/70 to-transparent" />
                  <span className="absolute left-6 top-6 grid size-20 place-items-center rounded-3xl bg-brand-cream shadow-xl"><ProductVector kind={product.vector} className="size-14" /></span>
                  {product.chip && <div className="absolute bottom-6 left-6 rounded-2xl bg-brand-cream/95 px-4 py-3 text-xs shadow-lg backdrop-blur"><p className="text-brand-navy/55">{product.chip.label}</p><p className="mt-0.5 flex items-center gap-2 font-display text-xl">{product.chip.value}<span className="rounded-full bg-brand-orange/20 px-2 py-0.5 font-sans text-[10px] font-bold">{product.chip.status}</span></p></div>}
                </div>
                <div className="flex flex-col p-8 md:p-12">
                  <div className="flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">{String(index + 1).padStart(2, "0")} · {product.badge}</p><span className="text-xs text-brand-navy/40">Live</span></div>
                  <h3 className="mt-4 font-display text-4xl md:text-5xl">{product.name}</h3>
                  <p className="mt-3 font-serif text-xl italic text-brand-navy/75">{product.tagline}</p>
                  <p className="mt-4 text-sm leading-7 text-brand-navy/65">{product.summary}</p>
                  {product.stats?.length > 0 && <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-brand-navy/10 py-6 sm:grid-cols-3">{product.stats.slice(0, 3).map((s) => <div key={s.label}><dt className="text-xs text-brand-navy/50">{s.label}</dt><dd className="font-display text-3xl">{s.value}</dd></div>)}</dl>}
                  <ul className="mt-6 flex flex-wrap gap-2">{(product.tags ?? []).map((tag) => <li key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1.5 text-xs"><Check className="size-3 text-brand-orange" />{tag}</li>)}</ul>
                  <Link href={`/products/${product.slug}`} className="mt-auto inline-flex items-center gap-2 self-start pt-8 text-sm font-semibold"><span className="rounded-full bg-brand-navy px-6 py-3 text-brand-cream transition group-hover:bg-brand-orange group-hover:text-brand-navy">Explore {product.name}</span><ArrowUpRight className="size-5 transition group-hover:rotate-45" /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy px-6 py-20 text-brand-cream md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl font-display text-4xl md:text-6xl">From demo to day one, <span className="italic text-brand-orange">in a week.</span></h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">{steps.map(([title, text], i) => <li key={title} className="rounded-3xl border border-brand-cream/10 p-8"><span className="font-display text-6xl text-brand-orange">0{i + 1}</span><h3 className="mt-6 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-brand-cream/60">{text}</p></li>)}</ol>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-orange p-8 text-brand-navy md:flex-row md:items-center md:p-12">
            <div><h3 className="font-display text-3xl md:text-4xl">Need something custom?</h3><p className="mt-2 text-sm text-brand-navy/70">We design and build SaaS, apps and AI tools around your business.</p></div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-navy px-7 py-4 text-sm font-semibold text-brand-cream">Talk to us <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
