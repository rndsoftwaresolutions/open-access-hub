import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleUserRound,
  Cloud,
  Headphones,
  MousePointer2,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "@/muftlo/next/link";
import { useParams } from "@/muftlo/next/navigation";
import ProductVector from "@/muftlo/Products/ProductVectors";
import { ProductPhone, ProductScreen } from "@/muftlo/Products/ProductVisuals";
import { getProductDetail } from "@/muftlo/Products/product-details";
import { useSiteContent } from "@/muftlo/SiteContent";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.6 } };

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products } = useSiteContent();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return <main className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-navy px-6 pt-32 text-center text-brand-cream">
      <h1 className="font-display text-4xl font-semibold">Product not found</h1>
      <p className="mt-3 text-brand-cream/60">This product may have moved or is coming soon.</p>
      <Link href="/products" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 font-semibold text-brand-navy"><ArrowLeft className="size-4" /> All products</Link>
    </main>;
  }

  const detail = getProductDetail(product);
  const others = products.filter((item) => item.slug !== product.slug);

  return <main className="bg-brand-navy px-2 pb-2 pt-24 text-brand-navy sm:px-4 sm:pb-4 sm:pt-28">
    <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[1.75rem] bg-brand-cream sm:rounded-[2.5rem]">
      <section id="overview" className="relative overflow-hidden px-5 pb-20 pt-6 sm:px-8 md:px-12 md:pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px]" style={{ backgroundImage: "radial-gradient(circle at 50% 38%, color-mix(in oklab, var(--color-brand-orange) 24%, transparent), transparent 54%)" }} aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-3xl items-center justify-between rounded-full bg-brand-navy p-2 pl-4 text-brand-cream shadow-xl shadow-brand-navy/15">
            <Link href="/products" className="flex items-center gap-2" aria-label="Back to all products"><ProductVector kind={product.vector} className="size-8" /><span className="hidden text-xs font-bold sm:block">{product.name}</span></Link>
            <nav className="hidden items-center gap-6 text-[11px] font-medium text-brand-cream/65 md:flex" aria-label="Product sections"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#who-its-for">Who it’s for</a></nav>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2.5 text-[11px] font-bold text-brand-navy">Book a demo <ArrowUpRight className="size-3.5" /></Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="mx-auto mt-16 max-w-4xl text-center md:mt-20">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">{product.badge} · By R&D Software Solutions</p>
            <h1 className="mt-5 font-display text-[clamp(3rem,6vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">{detail.heroTitle}</h1>
            <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-8 text-brand-navy/60">{detail.heroDescription}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#features" className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-brand-cream px-6 py-3.5 text-sm font-bold shadow-sm transition hover:border-brand-orange">Explore features <ChevronDown className="size-4" /></a><Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-brand-navy shadow-lg shadow-brand-orange/20 transition hover:-translate-y-0.5">Request a demo <ArrowUpRight className="size-4" /></Link></div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 45, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.85, delay: 0.2 }} className="relative mx-auto mt-16 max-w-5xl pb-36 sm:pb-40 md:mt-20">
            <div className="absolute -inset-10 rounded-[4rem] bg-brand-orange/10 blur-3xl" aria-hidden="true" />
            <ProductScreen product={product} className="relative mx-auto w-full" />
            <ProductPhone product={product} className="absolute -bottom-16 left-1/2 z-20 -translate-x-1/2 sm:-bottom-20" />
            <div className="absolute -left-2 bottom-12 z-10 hidden w-44 rounded-2xl border border-brand-navy/10 bg-paper p-4 shadow-xl md:block lg:-left-12"><span className="grid size-9 place-items-center rounded-xl bg-brand-orange"><Zap className="size-4" /></span><p className="mt-3 text-xs font-bold">Built for momentum</p><p className="mt-1 text-[10px] leading-5 text-brand-navy/50">Less admin. More meaningful work.</p></div>
            <div className="absolute -right-2 bottom-20 z-10 hidden w-44 rounded-2xl border border-brand-navy/10 bg-paper p-4 shadow-xl md:block lg:-right-12"><div className="flex items-center justify-between"><span className="text-[10px] font-bold">Live overview</span><span className="size-2 rounded-full bg-brand-orange" /></div><div className="mt-3 flex h-10 items-end gap-1">{[45, 70, 52, 88, 66, 100].map((height, index) => <i key={index} className={`flex-1 rounded-t ${index === 5 ? "bg-brand-orange" : "bg-brand-navy/15"}`} style={{ height: `${height}%` }} />)}</div></div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-6 sm:px-8 md:px-12">
        <div className="mx-auto max-w-6xl"><div className="mx-auto max-w-3xl text-center"><SectionLabel>One product. A clearer day.</SectionLabel><h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">The details that make a difference.</h2><p className="mt-4 font-serif text-lg leading-8 text-brand-navy/55">Practical tools, thoughtful automation and a shared view of the work that matters most.</p></div>
          <dl className="mt-12 grid gap-4 md:grid-cols-3">{product.stats.map((stat, index) => <motion.div key={stat.label} {...reveal} transition={{ duration: 0.55, delay: index * 0.08 }} className="rounded-[1.5rem] border border-brand-navy/10 bg-paper px-6 py-8 text-center shadow-sm"><dd className="font-display text-5xl font-semibold tracking-tight">{stat.value}</dd><dt className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">{stat.label}</dt><p className="mt-3 text-xs leading-5 text-brand-navy/45">Designed to give your team more clarity from day one.</p></motion.div>)}</dl>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 px-5 pb-24 sm:px-8 md:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal} className="grid overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-paper lg:grid-cols-[.85fr_1.15fr]">
            <div className="flex flex-col items-start justify-center p-7 md:p-12"><SectionLabel left>{detail.primaryEyebrow}</SectionLabel><h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">{detail.primaryTitle}</h2><p className="mt-5 text-sm leading-7 text-brand-navy/60">{detail.primaryText}</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-xs font-bold text-brand-navy">See it in a demo <ArrowUpRight className="size-4" /></Link></div>
            <div className="relative min-h-[390px] overflow-hidden bg-brand-orange/15 p-7 md:p-12"><div className="absolute -bottom-16 -right-12 size-64 rounded-full bg-brand-orange/25" aria-hidden="true" /><QuickActionCard product={product} /></div>
          </motion.div>

          <div className="mt-24 text-center"><SectionLabel>Everything you need</SectionLabel><h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">Made for the work behind the work.</h2><p className="mx-auto mt-4 max-w-2xl font-serif text-lg leading-8 text-brand-navy/55">Every feature is designed to remove friction, not add another system your team has to figure out.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{product.features.map(({ icon: Icon, title, text }, index) => <motion.article key={title} {...reveal} transition={{ duration: 0.5, delay: (index % 3) * 0.07 }} className="group rounded-[1.5rem] border border-brand-navy/10 bg-paper p-6 transition hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-xl hover:shadow-brand-navy/5"><div className="flex items-start justify-between"><span className="grid size-11 place-items-center rounded-xl bg-brand-navy text-brand-orange"><Icon className="size-5" /></span><span className="font-display text-sm italic text-brand-navy/30">0{index + 1}</span></div><h3 className="mt-6 font-display text-2xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-brand-navy/55">{text}</p></motion.article>)}</div>
        </div>
      </section>

      <section className="bg-brand-navy px-5 py-24 text-brand-cream sm:px-8 md:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div {...reveal}><SectionLabel left>{detail.storyEyebrow}</SectionLabel><h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{detail.storyTitle}</h2><p className="mt-6 max-w-lg font-serif text-lg leading-8 text-brand-cream/60">{detail.storyText}</p><ul className="mt-8 space-y-4">{["A live view of priorities and progress", "Clear ownership without constant follow-ups", "Insights that are easy to understand and act on"].map((item) => <li key={item} className="flex items-center gap-3 text-sm text-brand-cream/75"><span className="grid size-6 place-items-center rounded-full bg-brand-orange text-brand-navy"><Check className="size-3.5" /></span>{item}</li>)}</ul></motion.div>
          <motion.div {...reveal} className="relative"><div className="absolute -inset-8 rounded-full bg-brand-orange/10 blur-3xl" aria-hidden="true" /><InsightPanel product={product} /></motion.div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 px-5 py-24 sm:px-8 md:px-12">
        <div className="mx-auto max-w-6xl"><div className="grid gap-6 lg:grid-cols-[1fr_.65fr] lg:items-end"><div><SectionLabel left>From setup to everyday</SectionLabel><h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">A confident start.<br />A simpler every day.</h2></div><p className="max-w-md font-serif text-lg leading-8 text-brand-navy/55">Our team helps you get set up, learn the essentials and make the product feel like yours.</p></div>
          <ol className="mt-14 grid gap-5 lg:grid-cols-3">{detail.workflow.map(([title, text], index) => <motion.li key={title} {...reveal} transition={{ duration: 0.55, delay: index * 0.08 }} className="relative rounded-[1.5rem] border border-brand-navy/10 bg-paper p-7"><span className="font-display text-5xl font-semibold text-brand-orange/30">0{index + 1}</span><h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-brand-navy/55">{text}</p>{index < 2 && <ArrowRight className="absolute -right-4 top-10 z-10 hidden size-7 rounded-full bg-brand-orange p-1.5 text-brand-navy lg:block" />}</motion.li>)}</ol>
        </div>
      </section>

      <section id="who-its-for" className="scroll-mt-24 px-5 pb-24 sm:px-8 md:px-12">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-paper lg:grid-cols-[.85fr_1.15fr]">
          <div className="bg-brand-orange p-8 md:p-12"><SectionLabel left>Made for your world</SectionLabel><h2 className="mt-4 font-display text-4xl font-semibold leading-tight">Built around real teams, not generic workflows.</h2><p className="mt-5 text-sm leading-7 text-brand-navy/65">Start with what you need today, then shape the workspace as your business grows.</p><div className="mt-8 flex items-center gap-3 text-xs font-bold"><Settings2 className="size-5" /> Configured around your process</div></div>
          <ul className="grid gap-4 p-7 sm:grid-cols-2 md:p-10">{product.audience.map((item, index) => <motion.li key={item} {...reveal} transition={{ duration: 0.45, delay: index * 0.06 }} className="flex items-center gap-4 rounded-2xl border border-brand-navy/10 bg-brand-cream p-5"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-navy text-brand-orange"><CircleUserRound className="size-5" /></span><span className="text-sm font-semibold leading-6">{item}</span></motion.li>)}</ul>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">{[[ShieldCheck, "Secure by design", "Role-based access helps the right people see the right information."], [Cloud, "Ready wherever you work", "Keep your team connected across offices, devices and working styles."], [Headphones, "Human support included", "Get practical onboarding and help from people who know your product."]].map(([Icon, title, text]) => <article key={title} className="rounded-[1.5rem] border border-brand-navy/10 p-6"><Icon className="size-6 text-brand-orange" /><h3 className="mt-4 font-display text-xl font-semibold">{title}</h3><p className="mt-2 text-xs leading-6 text-brand-navy/50">{text}</p></article>)}</div>
      </section>

      <section className="px-5 pb-8 sm:px-8 md:px-12 md:pb-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand-navy px-7 py-14 text-center text-brand-cream md:px-12 md:py-20"><Sparkles className="absolute -left-8 -top-8 size-48 text-brand-orange/10" /><div className="relative"><ProductVector kind={product.vector} className="mx-auto size-20" /><h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">See what {product.name} can do for you.</h2><p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-8 text-brand-cream/60">Tell us how your team works. We’ll show you a simpler way forward with a personal, no-pressure walkthrough.</p><Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">Book your personal demo <ArrowUpRight className="size-4" /></Link></div></div>
      </section>

      {others.length > 0 && <section className="border-t border-brand-navy/10 px-5 py-20 sm:px-8 md:px-12"><div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><SectionLabel left>Keep exploring</SectionLabel><h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">More from R&D Products</h2></div><Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold text-brand-orange">View all products <ArrowRight className="size-4" /></Link></div><div className="mt-10 grid gap-4 md:grid-cols-2">{others.map((item) => <Link key={item.slug} href={`/products/${item.slug}`} className="group flex items-center gap-5 rounded-[1.5rem] border border-brand-navy/10 bg-paper p-6 transition hover:border-brand-orange"><span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-navy"><ProductVector kind={item.vector} className="size-12" /></span><span className="min-w-0 flex-1"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-orange">{item.badge}</span><span className="mt-1 block font-display text-2xl font-semibold">{item.name}</span><span className="mt-1 block truncate text-xs text-brand-navy/50">{item.tagline}</span></span><ArrowUpRight className="size-5 transition group-hover:rotate-45 group-hover:text-brand-orange" /></Link>)}</div></div></section>}
    </div>
  </main>;
}

function SectionLabel({ children, left = false }) {
  return <p className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange ${left ? "justify-start" : "justify-center"}`}><span className="h-0.5 w-7 bg-brand-orange" />{children}</p>;
}

function QuickActionCard({ product }) {
  return <div className="relative mx-auto max-w-md rounded-[1.75rem] border border-brand-navy/10 bg-brand-cream p-6 shadow-2xl shadow-brand-navy/10"><div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-navy/40">Your next steps</p><h3 className="mt-1 font-display text-2xl font-semibold">Ready when you are</h3></div><span className="grid size-11 place-items-center rounded-full border border-dashed border-brand-navy/25"><Plus className="size-5" /></span></div><div className="mt-6 space-y-3">{product.features.slice(0, 3).map(({ icon: Icon, title }, index) => <div key={title} className="flex items-center gap-3 rounded-xl border border-brand-navy/8 bg-paper p-3"><span className={`grid size-9 place-items-center rounded-lg ${index === 0 ? "bg-brand-orange" : "bg-brand-navy text-brand-cream"}`}><Icon className="size-4" /></span><span className="flex-1 text-xs font-semibold">{title}</span><CheckCircle2 className={`size-4 ${index === 0 ? "text-brand-orange" : "text-brand-navy/20"}`} /></div>)}</div><div className="mt-6 flex items-center justify-between border-t border-brand-navy/10 pt-4"><div className="flex -space-x-2">{["AR", "RS", "NK"].map((initials, index) => <span key={initials} className={`grid size-8 place-items-center rounded-full border-2 border-brand-cream text-[8px] font-bold ${index === 1 ? "bg-brand-orange" : "bg-brand-navy text-brand-cream"}`}>{initials}</span>)}</div><span className="text-[10px] text-brand-navy/45">Your team, together</span></div></div>;
}

function InsightPanel({ product }) {
  return <div className="relative rounded-[2rem] border border-brand-cream/10 bg-brand-cream p-5 text-brand-navy shadow-2xl md:p-7"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-brand-orange"><BarChart3 className="size-5" /></span><div><p className="text-xs font-bold">Performance overview</p><p className="mt-0.5 text-[9px] text-brand-navy/40">Updated just now</p></div></div><button type="button" aria-label="Decorative overview options" tabIndex={-1} className="pointer-events-none text-brand-navy/30"><Settings2 className="size-4" /></button></div><div className="mt-6 grid grid-cols-3 gap-2">{product.stats.map((stat) => <div key={stat.label} className="rounded-xl bg-paper p-3"><p className="font-display text-lg font-semibold">{stat.value}</p><p className="mt-1 truncate text-[8px] text-brand-navy/40">{stat.label}</p></div>)}</div><div className="mt-4 rounded-2xl border border-brand-navy/8 p-4"><div className="flex items-center justify-between"><span className="text-[10px] font-bold">Progress over time</span><span className="rounded-full bg-brand-orange/15 px-2 py-1 text-[8px] font-bold">This month</span></div><svg viewBox="0 0 400 130" className="mt-4 h-32 w-full" aria-hidden="true"><defs><linearGradient id="product-detail-chart" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--color-brand-orange)" stopOpacity=".35" /><stop offset="1" stopColor="var(--color-brand-orange)" stopOpacity="0" /></linearGradient></defs><path d="M0 112C48 105 58 74 100 82s59 20 94-12 48-5 86-31 70-7 120-31V130H0Z" fill="url(#product-detail-chart)" /><path d="M0 112C48 105 58 74 100 82s59 20 94-12 48-5 86-31 70-7 120-31" fill="none" stroke="var(--color-brand-orange)" strokeWidth="4" strokeLinecap="round" /><circle cx="400" cy="8" r="6" fill="var(--color-brand-orange)" /></svg></div><div className="mt-4 flex items-center gap-3 rounded-xl bg-brand-navy p-4 text-brand-cream"><MousePointer2 className="size-5 text-brand-orange" /><div><p className="text-[10px] font-semibold">One clear next step</p><p className="mt-0.5 text-[8px] text-brand-cream/45">Turn insight into action without leaving your workspace.</p></div><ArrowUpRight className="ml-auto size-4 text-brand-orange" /></div></div>;
}
