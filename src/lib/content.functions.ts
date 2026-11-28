import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";

const mediaPrefix = "site-media/";

async function resolveMedia(client: ReturnType<typeof createClient<Database>>, value: unknown): Promise<Json> {
  if (typeof value === "string" && value.startsWith(mediaPrefix)) {
    const path = value.slice(mediaPrefix.length);
    const { data } = await client.storage.from("site-media").createSignedUrl(path, 3600);
    return data?.signedUrl ?? "";
  }
  if (Array.isArray(value)) return Promise.all(value.map((item) => resolveMedia(client, item)));
  if (value && typeof value === "object") {
    const entries = await Promise.all(
      Object.entries(value).map(async ([key, item]) => [key, await resolveMedia(client, item)] as const),
    );
    return Object.fromEntries(entries);
  }
  return value as Json;
}

export const getPublicContentSeo = createServerFn({ method: "GET" })
  .inputValidator((input: { kind: "blog" | "product"; slug: string }) => input)
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const table = data.kind === "blog" ? "blog_posts" : "products";
    const result = await client.from(table).select("*").eq("slug", data.slug).eq("published", true).maybeSingle();
    if (result.error) throw new Error(result.error.message);
    const row = result.data as { title?: string; name?: string; excerpt?: string; seo_description?: string; summary?: string; description?: string; cover?: string } | null;
    if (!row) return null;
    // Published media is public content, but the private bucket is only readable
    // through short-lived URLs signed on the server after the public row is loaded.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return {
      title: row.title ?? row.name ?? "R&D Software Solutions",
      description: row.seo_description || row.excerpt || row.summary || row.description || "R&D Software Solutions",
      cover: await resolveMedia(supabaseAdmin, row.cover ?? ""),
    };
  });

export const getPublicSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });

  const [posts, products, testimonials, sections] = await Promise.all([
    client.from("blog_posts").select("*").eq("published", true).order("sort_order"),
    client.from("products").select("*").eq("published", true).order("sort_order"),
    client.from("testimonials").select("*").eq("published", true).order("sort_order"),
    client.from("site_sections").select("*").eq("published", true).order("sort_order"),
  ]);

  for (const result of [posts, products, testimonials, sections]) {
    if (result.error) throw new Error(result.error.message);
  }

  // Sign only media referenced by published rows; direct storage reads remain admin-only.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return {
    posts: await resolveMedia(supabaseAdmin, posts.data ?? []),
    products: await resolveMedia(supabaseAdmin, products.data ?? []),
    testimonials: await resolveMedia(supabaseAdmin, testimonials.data ?? []),
    sections: await resolveMedia(supabaseAdmin, sections.data ?? []),
    initialized: (sections.data ?? []).some((row) => row.page === "system" && row.section === "content-v1"),
  };
});
