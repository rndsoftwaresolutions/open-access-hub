import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";

export async function assertAdmin(client: SupabaseClient<Database>, userId: string) {
  const { data, error } = await client.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Administrator access required");
}

type SectionInput = { id?: string; page: string; section: string; title: string; content: NonNullable<Json>; published: boolean; sort_order: number };
type BlogInput = { id?: string; slug: string; category: string; title: string; excerpt: string; date: string; cover: string; author: string; read_time: string; body: Json[]; faq: Json[]; seo_description: string; published: boolean; sort_order: number };
type ProductInput = { id?: string; slug: string; name: string; badge: string; tagline: string; summary: string; description: string; cover: string; tags: string[]; stats: Json[]; features: Json[]; audience: string[]; presentation: NonNullable<Json>; published: boolean; sort_order: number };
type TestimonialInput = { id?: string; quote: string; name: string; title: string; company: string; company_logo: string; avatar: string; published: boolean; sort_order: number };

export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const [profile, posts, products, testimonials, sections] = await Promise.all([
      context.supabase.from("profiles").select("*").eq("id", context.userId).maybeSingle(),
      context.supabase.from("blog_posts").select("*").order("sort_order"),
      context.supabase.from("products").select("*").order("sort_order"),
      context.supabase.from("testimonials").select("*").order("sort_order"),
      context.supabase.from("site_sections").select("*").order("page").order("sort_order"),
    ]);
    for (const result of [profile, posts, products, testimonials, sections]) {
      if (result.error) throw new Error(result.error.message);
    }
    return { profile: profile.data, posts: posts.data ?? [], products: products.data ?? [], testimonials: testimonials.data ?? [], sections: sections.data ?? [], userId: context.userId };
  });

export const saveSection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: SectionInput) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const payload = { ...fields, ...(id ? { id } : {}) };
    const { error } = await context.supabase.from("site_sections").upsert(payload, { onConflict: "page,section" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveBlogPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: BlogInput) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const payload = { ...fields, ...(id ? { id } : {}) };
    const { error } = await context.supabase.from("blog_posts").upsert(payload, { onConflict: "slug" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: ProductInput) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const payload = { ...fields, ...(id ? { id } : {}) };
    const { error } = await context.supabase.from("products").upsert(payload, { onConflict: "slug" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveTestimonial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: TestimonialInput) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const payload = { ...fields, ...(id ? { id } : {}) };
    const { error } = await context.supabase.from("testimonials").upsert(payload);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteContentItem = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { kind: "blog" | "products" | "testimonials"; id: string }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const table = data.kind === "blog" ? "blog_posts" : data.kind;
    const { error } = await context.supabase.from(table).delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const updateAdminProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { display_name: string; avatar_url: string }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("profiles").upsert({ id: context.userId, ...data });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const getMediaLibrary = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: files, error } = await context.supabase.storage.from("site-media").list("uploads", { limit: 200, sortBy: { column: "created_at", order: "desc" } });
    if (error) throw new Error(error.message);
    const items = await Promise.all((files ?? []).filter((file) => file.name !== ".emptyFolderPlaceholder").map(async (file) => {
      const path = `uploads/${file.name}`;
      const { data } = await context.supabase.storage.from("site-media").createSignedUrl(path, 3600);
      return { name: file.name, reference: `site-media/${path}`, url: data?.signedUrl ?? "", createdAt: file.created_at, size: file.metadata?.size ?? 0 };
    }));
    return items;
  });
