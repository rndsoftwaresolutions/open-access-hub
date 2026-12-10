import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MoveRight } from "lucide-react";
import Link from "@/muftlo/next/link";
import ProductVector from "@/muftlo/Products/ProductVectors";
import { ProductHeroVisual, ProductScreen } from "@/muftlo/Products/ProductVisuals";
import { useSiteContent, usePageSection } from "@/muftlo/SiteContent";

const steps = [
  ["Tell us how you work", "A focused demo around your workflow, your people and your everyday challenges."],
  ["We shape your workspace", "Our team configures the product, imports your data and gets every detail in place."],
  ["Your team takes it from here", "Practical training, thoughtful onboarding and human support whenever you need it."],
];

export default function ProductsPage() {
  const { products } = useSiteContent();
  const { content } = usePageSection("products", "header");
  return <main className="bg-brand-cream text-brand-navy">
    <section className="relative overflow-hidden bg-brand-navy px-6 pb-16 pt-32 text-brand-cream md:px-8 md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]" aria-hidden="true"><div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-brand-cream)_1px,transparent_1px),linear-gradient(var(--color-brand-cream)_1px,transparent_1px)] bg-[size:72px_72px]" /></div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange"><span className="h-px w-10 bg-brand-orange" />{content.heroEyebrow ?? "The R&D product studio"}</p>
          <h1 className="mt-7 max-w-2xl font-display text-[clamp(3.4rem,6.3vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.045em]">{content.heroTitle ?? "Less busywork."}<br /><em className="font-medium text-brand-orange">{content.heroAccent ?? "More business."}</em></h1>
          <p className="mt-7 max-w-lg font-serif text-lg leading-8 text-brand-cream/65 md:text-xl">{content.heroDescription ?? "Thoughtful software for the work that keeps your company moving — designed to feel clear from day one."}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5"><a href="#all-products" className="inline-flex items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">{content.heroCta ?? "Explore the products"}<ArrowDown className="size-4" /></a><Link href="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-cream">Book a personal demo <ArrowUpRight className="size-4 text-brand-orange transition group-hover:rotate-45" /></Link></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.12 }}><ProductHeroVisual products={products} /></motion.div>
      </div>
      <nav aria-label="Product index" className="relative mx-auto mt-16 grid max-w-7xl border-t border-brand-cream/15 sm:grid-cols-3">{products.map((product, index) => <a key={product.slug} href={`#product-${product.slug}`} className="group flex items-center gap-4 border-b border-brand-cream/10 py-5 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"><span className="font-display text-sm italic text-brand-orange">0{index + 1}</span><span className="text-xs font-semibold sm:text-sm">{product.name}</span><ArrowDown className="ml-auto size-3.5 text-brand-cream/35 transition group-hover:translate-y-1 group-hover:text-brand-orange" /></a>)}</nav>
    </section>

    <section id="all-products" className="scroll-mt-20 px-6 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_.65fr] md:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">{content.eyebrow}</p><h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">{content.title}</h2></div>
        <p className="max-w-md font-serif text-lg leading-8 text-brand-navy/60 md:justify-self-end">{content.description}</p>
      </div>
    </section>

    <section aria-label="Our products" className="px-6 pb-24 md:px-8">
      <div className="mx-auto max-w-7xl">{products.map((product, index) => <motion.article id={`product-${product.slug}`} key={product.slug} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65 }} className="scroll-mt-24 border-t border-brand-navy/15 py-20 first:mt-14 md:py-28">
        <div className={`grid items-center gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-20 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div>
            <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-brand-orange"><ProductVector kind={product.vector} className="size-10" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-navy/40">Product {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</p><p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-orange">{product.badge}</p></div></div>
            <h3 className="mt-8 font-display text-5xl leading-[0.98] tracking-[-0.035em] md:text-7xl">{product.name}</h3>
            <p className="mt-5 max-w-md font-serif text-xl italic leading-8 text-brand-navy/75">{product.tagline}</p>
            <p className="mt-5 max-w-md text-sm leading-7 text-brand-navy/60">{product.summary}</p>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3">{(product.tags ?? []).map((tag) => <li key={tag} className="inline-flex items-center gap-2 text-xs font-semibold"><span className="grid size-5 place-items-center rounded-full bg-brand-orange/15"><Check className="size-3 text-brand-orange" /></span>{tag}</li>)}</ul>
            {product.stats?.length > 0 && <dl className="mt-9 grid grid-cols-3 border-y border-brand-navy/10 py-5">{product.stats.slice(0, 3).map((stat) => <div key={stat.label} className="border-r border-brand-navy/10 px-3 first:pl-0 last:border-r-0"><dd className="font-display text-2xl font-semibold md:text-3xl">{stat.value}</dd><dt className="mt-1 text-[10px] leading-4 text-brand-navy/45">{stat.label}</dt></div>)}</dl>}
            <Link href={`/products/${product.slug}`} className="group mt-8 inline-flex items-center gap-3 text-sm font-bold"><span className="border-b border-brand-navy/30 pb-1 transition group-hover:border-brand-orange group-hover:text-brand-orange">Discover {product.name}</span><span className="grid size-9 place-items-center rounded-full bg-brand-navy text-brand-cream transition group-hover:rotate-45 group-hover:bg-brand-orange group-hover:text-brand-navy"><ArrowUpRight className="size-4" /></span></Link>
          </div>
          <div className={`relative overflow-hidden rounded-[2rem] px-5 py-12 sm:px-10 md:px-14 ${index % 2 ? "bg-brand-navy text-brand-cream" : "bg-brand-orange/15 text-brand-navy"}`}>
            <span className="pointer-events-none absolute -right-6 -top-16 font-display text-[13rem] font-bold leading-none opacity-[0.055]" aria-hidden="true">0{index + 1}</span>
            <ProductScreen product={product} />
          </div>
        </div>
      </motion.article>)}</div>
    </section>

    <section className="relative overflow-hidden bg-brand-navy px-6 py-20 text-brand-cream md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl"><div className="grid gap-8 lg:grid-cols-[1fr_.55fr] lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">From demo to day one</p><h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.04] md:text-6xl">New software.<br /><em className="text-brand-orange">Without the upheaval.</em></h2></div><p className="max-w-md font-serif text-lg leading-8 text-brand-cream/55">You bring the way your team works. We make the product fit around it — not the other way around.</p></div>
        <ol className="mt-16 grid border-y border-brand-cream/15 md:grid-cols-3">{steps.map(([title, text], i) => <li key={title} className="relative border-b border-brand-cream/15 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0"><div className="flex items-center justify-between"><span className="font-display text-sm italic text-brand-orange">Step 0{i + 1}</span>{i < 2 && <MoveRight className="hidden size-5 text-brand-cream/20 md:block" />}</div><h3 className="mt-7 font-display text-2xl">{title}</h3><p className="mt-3 max-w-xs text-sm leading-7 text-brand-cream/55">{text}</p></li>)}</ol>
        <div className="mt-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Beyond off-the-shelf</p><h3 className="mt-3 font-display text-3xl md:text-5xl">Have something different in mind?</h3><p className="mt-3 text-sm text-brand-cream/55">We also design custom SaaS, apps and AI tools around your business.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">Let’s build it together <ArrowRight className="size-4" /></Link></div>
      </div>
    </section>
  </main>;
}
