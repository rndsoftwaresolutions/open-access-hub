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

  return {
    posts: await resolveMedia(client, posts.data ?? []),
    products: await resolveMedia(client, products.data ?? []),
    testimonials: await resolveMedia(client, testimonials.data ?? []),
    sections: await resolveMedia(client, sections.data ?? []),
    initialized: (sections.data ?? []).some((row) => row.page === "system" && row.section === "content-v1"),
  };
});
