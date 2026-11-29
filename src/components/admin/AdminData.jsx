import { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getAdminData } from "@/lib/admin.functions";
import { posts as fallbackPosts } from "@/muftlo/Blog/blog-data";
import { products as fallbackProducts } from "@/muftlo/Products/products-data";
import { testimonials as fallbackTestimonials } from "@/muftlo/Home/Testimonials";
import { defaultSections } from "@/muftlo/content-defaults";
import { ShieldX } from "lucide-react";

const AdminContext = createContext(null);

function fallbackPost(post, index) {
  return { ...post, read_time: post.readTime, seo_description: post.excerpt, published: true, sort_order: index };
}
function fallbackProduct(product, index) {
  const { vector, chip, tint, ...fields } = product;
  return { ...fields, presentation: { vector, chip, tint }, features: product.features.map((feature) => ({ ...feature, icon: feature.icon.displayName ?? "FileText" })), published: true, sort_order: index };
}

export function AdminDataProvider({ children }) {
  const load = useServerFn(getAdminData);
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["admin-data"], queryFn: () => load(), retry: false });
  const refresh = async () => {
    await Promise.all([queryClient.invalidateQueries({ queryKey: ["admin-data"] }), queryClient.invalidateQueries({ queryKey: ["public-site-content"] })]);
  };
  if (query.isPending) return <div className="flex min-h-screen items-center justify-center bg-brand-cream text-brand-navy"><div className="text-center"><span className="mx-auto mb-5 block h-10 w-10 animate-spin rounded-full border-2 border-brand-navy/15 border-t-brand-orange" /><p className="text-sm font-medium">Opening your content studio…</p></div></div>;
  if (query.error) return <main className="flex min-h-screen items-center justify-center bg-brand-cream px-6 text-brand-navy"><div className="max-w-md text-center"><ShieldX className="mx-auto h-12 w-12 text-brand-orange" /><h1 className="mt-5 font-display text-3xl">Administrator access required</h1><p className="mt-3 text-sm leading-6 text-brand-navy/60">This account is signed in, but it has not been approved as an administrator. Ask the site owner to grant access.</p><a href="/" className="mt-7 inline-flex rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-brand-cream">Return to website</a></div></main>;
  const raw = query.data;
  const initialized = raw.sections.some((section) => section.page === "system" && section.section === "content-v1");
  const value = {
    ...raw,
    posts: initialized ? raw.posts : fallbackPosts.map(fallbackPost),
    products: initialized ? raw.products : fallbackProducts.map(fallbackProduct),
    testimonials: initialized ? raw.testimonials : fallbackTestimonials.map((item, index) => ({ ...item, company_logo: item.companyLogo, published: true, sort_order: index })),
    sections: defaultSections.map((section, index) => {
      const saved = raw.sections.find((row) => row.page === section.page && row.section === section.section);
      return saved ? { ...saved, content: { ...section.content, ...saved.content } } : { ...section, published: true, sort_order: index };
    }).concat(raw.sections.filter((row) => row.page !== "system" && !defaultSections.some((section) => section.page === row.page && section.section === row.section))),
    refresh,
  };
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdminData() {
  return useContext(AdminContext);
}
