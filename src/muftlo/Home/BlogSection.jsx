import Link from "@/muftlo/next/link";
import { motion } from "framer-motion";
import { useSiteContent } from "@/muftlo/SiteContent";
import logo from "@/assets/rd-logo-transparent.png.asset.json";

export default function RecentBlogs() {
  const { posts } = useSiteContent();
  return (
    <section className="px-6 py-20 md:px-16">
      <div className="mb-12 text-center text-white">
        <h2 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">Our Recent <span className="text-brand-orange">Blogs</span></h2>
        <p className="mx-auto max-w-2xl text-lg text-white/60">Stay ahead with insights and trends shaping the digital future.</p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((p, i) => (
          <motion.div key={p.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.12 }} viewport={{ once: true }}>
            <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-brand-cream p-2.5 shadow-lg transition duration-300 hover:-translate-y-1">
              <div className="overflow-hidden rounded-xl">
                <img src={p.cover} alt={p.title} loading="lazy" className="h-52 w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col px-4 pb-3 pt-5 text-brand-navy">
                <span className="mb-3 self-start rounded bg-brand-orange/20 px-2 py-1 text-[10px] font-bold uppercase tracking-widest">{p.category}</span>
                <h3 className="font-display text-xl font-semibold leading-snug">{p.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm text-brand-navy/70">{p.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-6 text-xs">
                  <div className="flex items-center gap-2">
                    <img src={logo.url} alt="" className="h-8 w-8 rounded-full bg-brand-navy object-contain p-1" />
                    <div><p className="font-medium">By R&D Editorial</p><p className="text-brand-navy/60">{p.date}</p></div>
                  </div>
                  <span className="text-brand-navy/60">{p.readTime}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
