import { Link } from "@tanstack/react-router";
import { ArrowRight, Files, Newspaper, Package, MessageSquareQuote, Images, ExternalLink } from "lucide-react";
import { useAdminData } from "./AdminData";
import BlogManager from "./BlogManager";
import ProductManager from "./ProductManager";
import { PageManager, TestimonialManager, MediaManager, ProfileManager } from "./OtherManagers";
import { ResponsesManager, JobsManager } from "./ResponsesManagers";
import { Route } from "@/routes/_authenticated/admin.$section";

export function AdminOverview() {
  const { posts, products, testimonials, sections } = useAdminData();
  const cards = [
    { label: "Page sections", value: sections.length, icon: Files, section: "pages" },
    { label: "Blog stories", value: posts.length, icon: Newspaper, section: "blog" },
    { label: "Products", value: products.length, icon: Package, section: "products" },
    { label: "Testimonials", value: testimonials.length, icon: MessageSquareQuote, section: "testimonials" },
  ];
  return <div className="space-y-8"><section className="relative overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-brand-cream md:p-10"><div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[50px] border-brand-orange/10" /><p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-orange">Your content, clearly organised</p><h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">Good morning. What shall we <em className="text-brand-orange">create today?</em></h2><p className="mt-4 max-w-xl text-sm leading-7 text-brand-cream/55">Edit your website’s words, pictures and stories without touching the design. Everything is saved securely and published on your terms.</p><div className="mt-7 flex flex-wrap gap-3"><Link to="/admin/$section" params={{ section: "blog" }} className="flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-brand-navy">Write a story<ArrowRight className="h-4 w-4" /></Link><a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-brand-cream/15 px-5 py-3 text-sm">View website<ExternalLink className="h-4 w-4" /></a></div></section><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <Link key={card.section} to="/admin/$section" params={{ section: card.section }} className="group rounded-2xl border border-brand-navy/10 bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-orange/40"><div className="flex items-start justify-between"><span className="rounded-xl bg-brand-orange/10 p-3 text-brand-orange"><card.icon className="h-5 w-5" /></span><ArrowRight className="h-4 w-4 text-brand-navy/25 transition group-hover:text-brand-orange" /></div><p className="mt-6 font-display text-4xl font-semibold">{card.value}</p><p className="mt-1 text-xs font-medium text-brand-navy/45">{card.label}</p></Link>)}</div><div className="grid min-w-0 gap-6 lg:grid-cols-[1.25fr_0.75fr]"><section className="min-w-0 rounded-2xl border border-brand-navy/10 bg-card p-6"><div className="mb-5 flex items-center justify-between"><h3 className="font-display text-xl">Recent stories</h3><Link to="/admin/$section" params={{ section: "blog" }} className="text-xs font-semibold text-brand-orange">View all</Link></div><div className="divide-y divide-brand-navy/8">{posts.slice(0, 4).map((post) => <Link key={post.slug} to="/admin/$section" params={{ section: "blog" }} className="flex items-center gap-4 py-3"><img src={post.cover} alt="" className="h-12 w-16 rounded-lg object-cover" /><div className="min-w-0"><p className="truncate text-sm font-medium">{post.title}</p><p className="mt-1 text-xs text-brand-navy/40">{post.category} · {post.date}</p></div><span className={`ml-auto h-2 w-2 rounded-full ${post.published ? "bg-brand-orange" : "bg-brand-navy/20"}`} /></Link>)}</div></section><section className="min-w-0 rounded-2xl border border-brand-navy/10 bg-brand-orange/10 p-6"><Images className="h-7 w-7 text-brand-orange" /><h3 className="mt-5 font-display text-2xl">A home for every image</h3><p className="mt-3 text-sm leading-6 text-brand-navy/55">Upload once, then reuse your pictures in stories, products, pages and testimonials.</p><Link to="/admin/$section" params={{ section: "media" }} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">Open media library<ArrowRight className="h-4 w-4" /></Link></section></div></div>;
}

export function AdminSectionPage() {
  const { section } = Route.useParams();
  if (section === "responses") return <ResponsesManager />;
  if (section === "jobs") return <JobsManager />;
  if (section === "pages") return <PageManager />;
  if (section === "blog") return <BlogManager />;
  if (section === "products") return <ProductManager />;
  if (section === "testimonials") return <TestimonialManager />;
  if (section === "media") return <MediaManager />;
  if (section === "profile") return <ProfileManager />;
  return <div className="rounded-2xl border border-brand-navy/10 bg-card p-10 text-center"><h2 className="font-display text-2xl">This section does not exist</h2><Link to="/admin" className="mt-5 inline-flex text-sm font-semibold text-brand-orange">Back to overview</Link></div>;
}
