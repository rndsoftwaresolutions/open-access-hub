import Link from "@/muftlo/next/link";
import { ArrowRight } from "lucide-react";
import { useSiteContent, usePageSection } from "@/muftlo/SiteContent";

function Card({ post, imageFirst, featured }) {
  const img = (
    <div className="overflow-hidden rounded-xl">
      <img src={post.cover} alt={post.title} loading="lazy"
        className="h-52 w-full object-cover grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-105" />
    </div>
  );
  const text = (
    <div className={`rounded-xl border p-5 ${featured ? "border-brand-navy/20 bg-brand-orange" : "border-ink/10 bg-paper"}`}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-ink/60">{post.category} · {post.date}</p>
      <h3 className="font-display text-xl font-semibold leading-snug text-ink">{post.title}</h3>
      <div className="my-3 h-px bg-ink/15" />
      <p className="line-clamp-3 font-serif text-sm text-ink/70">{post.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink">Read more <ArrowRight className="h-4 w-4" /></span>
    </div>
  );
  return (
    <Link href={`/blog/${post.slug}`}
      className={`group flex flex-col gap-3 rounded-2xl p-3 transition ${featured ? "bg-brand-orange" : "bg-ink/5 hover:bg-ink/10"}`}>
      {imageFirst ? <>{img}{text}</> : <>{text}{img}</>}
    </Link>
  );
}

export default function BlogsPage() {
  const { posts } = useSiteContent();
  const { content } = usePageSection("blog", "header");
  return (
    <main className="min-h-screen bg-paper px-6 pb-24 pt-32 text-ink md:px-10">
      <header className="mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium">
          <span className="h-3 w-5 rounded-full bg-brand-orange" /> {content.eyebrow}
        </p>
        <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">{content.title}</h1>
        <p className="mt-4 font-serif text-lg text-ink/70">{content.description}</p>
      </header>
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Card key={p.slug} post={p} imageFirst={i % 3 !== 1} featured={i === 1} />
        ))}
      </div>
    </main>
  );
}
