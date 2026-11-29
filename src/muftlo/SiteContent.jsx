import { createContext, useContext, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPublicSiteContent } from "@/lib/content.functions";
import { posts as fallbackPosts } from "@/muftlo/Blog/blog-data";
import { products as fallbackProducts } from "@/muftlo/Products/products-data";
import { testimonials as fallbackTestimonials } from "@/muftlo/Home/Testimonials";
import { defaultSections } from "@/muftlo/content-defaults";
import { BarChart3, Bell, CalendarDays, CheckCircle2, Clock3, FileText, FolderKanban, LayoutDashboard, MessageCircle, Megaphone, Receipt, ShieldCheck, Users } from "lucide-react";

const icons = { BarChart3, Bell, CalendarDays, CheckCircle2, Clock3, FileText, FolderKanban, LayoutDashboard, MessageCircle, Megaphone, Receipt, ShieldCheck, Users };
const ContentContext = createContext({ posts: fallbackPosts, products: fallbackProducts, testimonials: fallbackTestimonials, sections: defaultSections, loading: false });

function normalizePost(row) {
  return { ...row, readTime: row.read_time ?? row.readTime ?? "6 min read", faq: row.faq ?? [], body: row.body ?? [] };
}

function normalizeProduct(row) {
  const presentation = row.presentation ?? {};
  return {
    ...presentation,
    ...row,
    features: (row.features ?? []).map((feature) => ({ ...feature, icon: typeof feature.icon === "string" ? icons[feature.icon] ?? FileText : feature.icon ?? FileText })),
    tags: row.tags ?? [], stats: row.stats ?? [], audience: row.audience ?? [],
  };
}

export function SiteContentProvider({ children }) {
  const { data, isLoading } = useQuery({ queryKey: ["public-site-content"], queryFn: () => getPublicSiteContent(), staleTime: 60_000 });
  const value = useMemo(() => {
    if (!data?.initialized) return { posts: fallbackPosts, products: fallbackProducts, testimonials: fallbackTestimonials, sections: defaultSections, loading: isLoading };
    return {
      posts: (data.posts ?? []).map(normalizePost),
      products: (data.products ?? []).map(normalizeProduct),
      testimonials: data.testimonials ?? [],
      sections: data.sections ?? [],
      loading: isLoading,
    };
  }, [data, isLoading]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(ContentContext);
}

export function usePageSection(page, section) {
  const { sections } = useSiteContent();
  const fallback = defaultSections.find((item) => item.page === page && item.section === section);
  const saved = sections.find((item) => item.page === page && item.section === section);
  if (saved) return { ...saved, content: { ...fallback?.content, ...saved.content } };
  return fallback ?? { content: {} };
}
