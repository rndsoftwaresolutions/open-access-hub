import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Plus, ChevronLeft, MessageSquareQuote, Copy, Trash2, Upload, Save, FileJson, Images } from "lucide-react";
import { toast } from "sonner";
import { saveSection, saveTestimonial, deleteContentItem, updateAdminProfile, getMediaLibrary } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { useAdminData } from "./AdminData";
import { Field, TextInput, TextArea, ImageField, StringList, EditorCard, SaveBar } from "./EditorFields";

function JsonField({ label, value, onChange }) {
  const [text, setText] = useState(JSON.stringify(value, null, 2));
  function save() {
    try { onChange(JSON.parse(text)); toast.success("Structured content updated"); } catch { toast.error("This needs valid JSON formatting"); }
  }
  return <Field label={label} hint="Advanced structured content"><textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} className="w-full rounded-xl border border-brand-navy/12 bg-brand-navy p-4 font-mono text-xs leading-6 text-brand-cream outline-none focus:border-brand-orange" /><button type="button" onClick={save} className="mt-2 flex items-center gap-2 text-xs font-semibold text-brand-orange"><FileJson className="h-4 w-4" />Apply structured content</button></Field>;
}

const prettyLabel = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());

export function PageManager() {
  const { sections, refresh } = useAdminData();
  const pages = [...new Set(sections.map((section) => section.page))];
  const [page, setPage] = useState(pages[0] ?? "home");
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const visible = sections.filter((section) => section.page === page);
  const current = draft ?? visible[0];
  const update = (key, value) => setDraft((old) => ({ ...(old ?? current), content: { ...(old ?? current).content, [key]: value } }));
  async function save() {
    setSaving(true);
    try { await saveSection({ data: { ...current, sort_order: Number(current.sort_order) || 0 } }); await refresh(); setDraft(null); toast.success("Page section saved"); } catch (error) { toast.error(error.message); } finally { setSaving(false); }
  }
  return <div className="grid gap-6 xl:grid-cols-[240px_1fr]"><aside className="space-y-5"><div className="flex flex-wrap gap-2 xl:block xl:space-y-1">{pages.map((item) => <button key={item} onClick={() => { setPage(item); setDraft(null); }} className={`rounded-xl px-4 py-3 text-left text-sm font-medium capitalize xl:w-full ${page === item ? "bg-brand-navy text-brand-cream" : "bg-card text-brand-navy/55"}`}>{item}</button>)}</div><div className="rounded-2xl border border-brand-navy/10 bg-brand-orange/10 p-4 text-xs leading-5 text-brand-navy/60">Text and image fields update the matching section on your public website. Save each section after editing.</div></aside><div><div className="mb-5 flex flex-wrap gap-2">{visible.map((section) => <button key={section.section} onClick={() => setDraft(structuredClone(section))} className={`rounded-full border px-4 py-2 text-xs font-semibold ${current?.section === section.section ? "border-brand-orange bg-brand-orange/10 text-brand-orange" : "border-brand-navy/10 bg-card text-brand-navy/50"}`}>{section.title || section.section}</button>)}</div>{current ? <EditorCard title={current.title || current.section}><div className="mb-6 grid gap-4 md:grid-cols-[1fr_160px]"><TextInput label="Section title" value={current.title} onChange={(title) => setDraft({ ...current, title })} /><TextInput label="Sort order" type="number" value={current.sort_order} onChange={(sort_order) => setDraft({ ...current, sort_order })} /></div><div className="grid gap-5 md:grid-cols-2">{Object.entries(current.content ?? {}).map(([key, value]) => <div key={key} className={typeof value === "string" && value.length < 100 && !/image|logo|cover|avatar/i.test(key) ? "" : "md:col-span-2"}>{/image|logo|cover|avatar/i.test(key) ? <ImageField label={prettyLabel(key)} value={value} onChange={(next) => update(key, next)} /> : Array.isArray(value) && value.every((item) => typeof item === "string") ? <StringList label={prettyLabel(key)} items={value} onChange={(next) => update(key, next)} /> : typeof value === "string" ? value.length > 100 || /description|paragraph|address|tagline/i.test(key) ? <TextArea label={prettyLabel(key)} value={value} onChange={(next) => update(key, next)} /> : <TextInput label={prettyLabel(key)} value={value} onChange={(next) => update(key, next)} /> : <JsonField label={prettyLabel(key)} value={value} onChange={(next) => update(key, next)} />}</div>)}</div><SaveBar saving={saving} onSave={save} published={current.published} onPublished={(published) => setDraft({ ...current, published })} /></EditorCard> : <p>No editable sections found for this page.</p>}</div></div>;
}

const emptyTestimonial = { quote: "", name: "", title: "", company: "", company_logo: "", avatar: "", published: false, sort_order: 100 };
export function TestimonialManager() {
  const { testimonials, refresh } = useAdminData();
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const update = (key, value) => setDraft((old) => ({ ...old, [key]: value }));
  async function save() {
    if (!draft.name || !draft.quote) { toast.error("Add the client name and quote"); return; }
    setSaving(true);
    try { await saveTestimonial({ data: { ...draft, sort_order: Number(draft.sort_order) || 0 } }); await refresh(); toast.success("Testimonial saved"); setDraft(null); } catch (error) { toast.error(error.message); } finally { setSaving(false); }
  }
  async function remove() {
    if (!draft.id || !window.confirm("Delete this testimonial permanently?")) return;
    try { await deleteContentItem({ data: { kind: "testimonials", id: draft.id } }); await refresh(); toast.success("Testimonial deleted"); setDraft(null); } catch (error) { toast.error(error.message); }
  }
  if (draft) return <div className="mx-auto max-w-4xl"><button onClick={() => setDraft(null)} className="mb-6 flex items-center gap-2 text-sm text-brand-navy/55"><ChevronLeft className="h-4 w-4" />All testimonials</button><EditorCard title={draft.name || "New testimonial"}><div className="grid gap-6 md:grid-cols-2"><div className="space-y-5"><TextInput label="Client name" value={draft.name} onChange={(value) => update("name", value)} /><TextInput label="Job title" value={draft.title} onChange={(value) => update("title", value)} /><TextInput label="Company" value={draft.company} onChange={(value) => update("company", value)} /><TextInput label="Sort order" type="number" value={draft.sort_order} onChange={(value) => update("sort_order", value)} /><ImageField label="Client photo" value={draft.avatar} onChange={(value) => update("avatar", value)} /><ImageField label="Company logo" value={draft.company_logo} onChange={(value) => update("company_logo", value)} /></div><TextArea label="Client quote" value={draft.quote} onChange={(value) => update("quote", value)} rows={14} /></div>{draft.id && <button onClick={remove} className="mt-5 text-sm text-destructive">Delete testimonial</button>}<SaveBar saving={saving} onSave={save} onCancel={() => setDraft(null)} published={draft.published} onPublished={(value) => update("published", value)} /></EditorCard></div>;
  return <><div className="mb-6 flex items-center justify-between"><p className="text-sm text-brand-navy/50">{testimonials.length} client stories</p><button onClick={() => setDraft(structuredClone(emptyTestimonial))} className="flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-brand-cream"><Plus className="h-4 w-4" />New testimonial</button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{testimonials.map((item, index) => <button key={item.id ?? item.company ?? index} onClick={() => setDraft(structuredClone(item))} className="rounded-2xl border border-brand-navy/10 bg-card p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-brand-navy font-display text-brand-orange">{item.avatar ? <img src={item.avatar} alt="" className="h-full w-full object-cover" /> : item.name.slice(0, 1)}</span><div><h3 className="font-display text-lg">{item.name}</h3><p className="text-xs text-brand-navy/45">{item.company}</p></div><span className="ml-auto text-[10px] uppercase text-brand-navy/40">{item.published ? "Live" : "Hidden"}</span></div><MessageSquareQuote className="mt-5 h-5 w-5 text-brand-orange" /><p className="mt-2 line-clamp-4 font-serif text-sm italic leading-6 text-brand-navy/60">{item.quote}</p></button>)}</div></>;
}

export function MediaManager() {
  const load = useServerFn(getMediaLibrary);
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["admin-media"], queryFn: () => load() });
  const [uploading, setUploading] = useState(false);
  async function upload(event) {
    const files = [...(event.target.files ?? [])];
    if (!files.length) return;
    setUploading(true);
    for (const file of files) {
      const path = `uploads/${crypto.randomUUID()}-${file.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-")}`;
      const { error } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type });
      if (error) toast.error(error.message);
    }
    await queryClient.invalidateQueries({ queryKey: ["admin-media"] });
    setUploading(false); toast.success("Media library updated");
  }
  async function remove(item) {
    if (!window.confirm(`Delete ${item.name}? Content using this image will lose it.`)) return;
    const { error } = await supabase.storage.from("site-media").remove([item.reference.slice(11)]);
    if (error) toast.error(error.message); else { await queryClient.invalidateQueries({ queryKey: ["admin-media"] }); toast.success("Image deleted"); }
  }
  return <><div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-brand-navy/20 bg-card p-6"><div className="mr-auto"><h2 className="font-display text-xl">Upload website images</h2><p className="mt-1 text-xs text-brand-navy/45">JPG, PNG, WebP, GIF or SVG · up to 10 MB each</p></div><label className="flex cursor-pointer items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-brand-cream"><Upload className="h-4 w-4" />{uploading ? "Uploading…" : "Choose images"}<input type="file" accept="image/*" multiple onChange={upload} disabled={uploading} className="hidden" /></label></div>{query.isPending ? <p className="text-sm text-brand-navy/50">Loading your image library…</p> : <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">{(query.data ?? []).map((item) => <article key={item.reference} className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-card"><div className="flex h-44 items-center justify-center bg-brand-navy/5">{item.url ? <img src={item.url} alt={item.name} className="h-full w-full object-cover" /> : <Images className="text-brand-navy/20" />}</div><div className="p-4"><p className="truncate text-xs font-medium" title={item.name}>{item.name}</p><p className="mt-1 text-[10px] text-brand-navy/40">{item.size ? `${Math.round(item.size / 1024)} KB` : "Image"}</p><div className="mt-3 flex gap-2"><button onClick={() => { navigator.clipboard.writeText(item.reference); toast.success("Image reference copied"); }} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-navy/10 py-2 text-xs"><Copy className="h-3 w-3" />Copy reference</button><button onClick={() => remove(item)} aria-label="Delete image" className="rounded-lg border border-destructive/15 px-3 text-destructive"><Trash2 className="h-3 w-3" /></button></div></div></article>)}</div>}</>;
}

export function ProfileManager() {
  const { profile, refresh } = useAdminData();
  const [name, setName] = useState(profile?.display_name ?? "");
  const [avatar, setAvatar] = useState(profile?.avatar_url ?? "");
  const [saving, setSaving] = useState(false);
  async function save() {
    setSaving(true);
    try { await updateAdminProfile({ data: { display_name: name, avatar_url: avatar } }); await refresh(); toast.success("Profile saved"); } catch (error) { toast.error(error.message); } finally { setSaving(false); }
  }
  return <div className="mx-auto max-w-3xl"><EditorCard title="Your administrator profile"><div className="grid gap-6 md:grid-cols-[240px_1fr]"><ImageField label="Profile photo" value={avatar} onChange={setAvatar} /><div><TextInput label="Display name" value={name} onChange={setName} /><p className="mt-5 rounded-xl bg-brand-orange/10 p-4 text-xs leading-5 text-brand-navy/60">Your name and photo identify you inside the content studio. Your administrator role is managed separately and cannot be edited here.</p></div></div><SaveBar saving={saving} onSave={save} /></EditorCard></div>;
}
