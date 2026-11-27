import { useState } from "react";
import Link from "@/muftlo/next/link";
import { useParams } from "@/muftlo/next/navigation";
import { ChevronDown, Quote } from "lucide-react";
import { useSiteContent } from "@/muftlo/SiteContent";

function Block({ b, first }) {
  switch (b.type) {
    case "h2": return <h2 className="mt-10 mb-3 font-display text-3xl font-semibold">{b.text}</h2>;
    case "h3": return <h3 className="mt-8 mb-2 font-display text-2xl font-semibold italic">{b.text}</h3>;
    case "quote": return (
      <blockquote className="my-10 border-y-2 border-ink py-6 text-center">
        <Quote className="mx-auto mb-3 h-6 w-6 text-brand-orange" />
        <p className="font-display text-2xl italic leading-snug md:text-3xl">“{b.text}”</p>
        <cite className="mt-3 block text-xs font-semibold not-italic uppercase tracking-widest text-ink/60">— {b.cite}</cite>
      </blockquote>);
    case "highlight": return (
      <aside className="my-8 border-l-4 border-brand-orange bg-brand-orange/10 p-5">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-brand-orange">{b.title}</p>
        <p className="font-serif text-lg">{b.text}</p>
      </aside>);
    case "image": return (
      <figure className="my-8">
        <img src={b.src} alt={b.caption} loading="lazy" className="w-full border border-ink/20 grayscale-[30%]" />
        <figcaption className="mt-2 border-b border-ink/15 pb-2 font-serif text-sm italic text-ink/60">{b.caption}</figcaption>
      </figure>);
    case "list": return (
      <ul className="my-4 list-[square] space-y-2 pl-6 font-serif text-lg marker:text-brand-orange">
        {b.items.map((it) => <li key={it}>{it}</li>)}
      </ul>);
    default: return (
      <p className={`my-4 font-serif text-lg leading-relaxed ${first ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-extrabold first-letter:leading-[0.8]" : ""}`}>
        {b.text}{b.link && <> <Link href={b.link.href} className="font-semibold text-brand-orange underline decoration-2 underline-offset-4 hover:text-ink">{b.link.label} →</Link></>}
      </p>);
  }
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [open, setOpen] = useState(0);
  const { posts } = useSiteContent();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return (
    <main className="flex min-h-screen items-center justify-center bg-paper text-ink">
      <p className="font-display text-2xl">Story not found. <Link href="/blog" className="underline">Back to the journal</Link></p>
    </main>);
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-paper pb-24 pt-28 text-ink">
      <article className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between border-y-4 border-double border-ink py-2 text-xs font-semibold uppercase tracking-widest">
          <span>The R&D Journal</span><span>{post.date}</span>
        </div>
        <header className="py-10 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-orange">{post.category}</p>
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-extrabold leading-tight md:text-6xl">{post.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-xl italic text-ink/70">{post.excerpt}</p>
          <p className="mt-6 text-sm">By <strong>{post.author}</strong> · {post.readTime}</p>
        </header>
        <figure>
          <img src={post.cover} alt={post.title} className="max-h-[520px] w-full object-cover" />
          <figcaption className="mt-2 border-b border-ink/20 pb-3 font-serif text-sm italic text-ink/60">{post.title} — Photo: R&D Studio</figcaption>
        </figure>

        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_260px]">
          <div>{post.body.map((b, i) => <Block key={i} b={b} first={i === 0} />)}</div>
          <aside className="space-y-8 md:border-l md:border-ink/20 md:pl-8">
            <div>
              <p className="border-b-2 border-ink pb-1 text-xs font-bold uppercase tracking-widest">In this story</p>
              <ol className="mt-3 space-y-2 font-serif">
                {post.body.filter((b) => b.type === "h2").map((b) => <li key={b.text} className="border-b border-ink/10 pb-2">{b.text}</li>)}
              </ol>
            </div>
            <div>
              <p className="border-b-2 border-ink pb-1 text-xs font-bold uppercase tracking-widest">More stories</p>
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="block border-b border-ink/10 py-3 font-display text-lg leading-snug hover:text-brand-orange">{p.title}</Link>
              ))}
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t-4 border-double border-ink pt-8">
          <h2 className="mb-6 font-display text-3xl font-semibold">Frequently Asked Questions</h2>
          {post.faq.map((f, i) => (
            <div key={f.q} className="border-b border-ink/20">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
                className="flex w-full items-center justify-between py-4 text-left font-display text-xl">
                {f.q}<ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="pb-5 font-serif text-lg text-ink/75">{f.a}</p>}
            </div>
          ))}
        </section>
      </article>
    </main>
  );
}
