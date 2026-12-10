import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { inquirySchema, jobSchema } from "./inquiry-schema";
import { createPublicClient } from "./public-client.server";
import { assertAdmin } from "./admin.functions";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { error } = await createPublicClient().from("inquiries").insert({ ...data, status: "new" });
    if (error) {
      console.error("inquiry insert failed", error.message);
      return { ok: false as const, error: "We couldn't send your message. Please try again." };
    }
    return { ok: true as const };
  });

export const getPublicJobs = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await createPublicClient().from("job_posts").select("*").eq("published", true).order("sort_order").order("created_at").limit(100);
  if (error) throw new Error("Open roles could not be loaded.");
  return data ?? [];
});

export const getAdminResponses = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const [inquiries, jobs] = await Promise.all([
      context.supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(500),
      context.supabase.from("job_posts").select("*").order("sort_order").order("created_at"),
    ]);
    if (inquiries.error) throw new Error(inquiries.error.message);
    if (jobs.error) throw new Error(jobs.error.message);
    return { inquiries: inquiries.data ?? [], jobs: jobs.data ?? [] };
  });

export const updateInquiryStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid(), status: z.enum(["new", "contacted", "closed"]) }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("inquiries").update({ status: data.status }).eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteInquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("inquiries").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveJobPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => jobSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...fields } = data;
    const payload = { ...fields, updated_at: new Date().toISOString() };
    const result = id
      ? await context.supabase.from("job_posts").update(payload).eq("id", id)
      : await context.supabase.from("job_posts").insert(payload);
    if (result.error) throw new Error(result.error.message);
    return { ok: true };
  });

export const deleteJobPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("job_posts").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
