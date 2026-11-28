import { useEffect, useState } from "react";
import { ImagePlus, LoaderCircle, Trash2, ArrowUp, ArrowDown, Plus, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function Field({ label, hint, children }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-brand-navy/60">{label}</span>{children}{hint && <span className="mt-1.5 block text-xs text-brand-navy/45">{hint}</span>}</label>;
}

export function TextInput({ label, value, onChange, ...props }) {
  return <Field label={label}><input value={value ?? ""} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-xl border border-brand-navy/12 bg-card px-4 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10" {...props} /></Field>;
}

export function TextArea({ label, value, onChange, rows = 4, ...props }) {
  return <Field label={label}><textarea value={value ?? ""} onChange={(event) => onChange(event.target.value)} rows={rows} className="w-full resize-y rounded-xl border border-brand-navy/12 bg-card px-4 py-3 text-sm leading-6 outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10" {...props} /></Field>;
}

export function Toggle({ checked, onChange, label }) {
  return <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 rounded-xl border border-brand-navy/10 bg-card px-4 py-3 text-sm font-medium text-brand-navy"><span className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-brand-orange" : "bg-brand-navy/15"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-card transition-all ${checked ? "left-6" : "left-1"}`} /></span>{label}</button>;
}

export function ImageField({ label, value, onChange }) {
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (!value) { setPreview(""); return; }
    if (!value.startsWith("site-media/")) { setPreview(value); return; }
    void supabase.storage.from("site-media").createSignedUrl(value.slice(11), 3600).then(({ data, error }) => { if (active) { if (error) setError(error.message); else setPreview(data?.signedUrl ?? ""); } });
    return () => { active = false; };
  }, [value]);
  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true); setError("");
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
    const path = `uploads/${crypto.randomUUID()}-${safeName}`;
    const { error: uploadError } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type });
    if (uploadError) setError(uploadError.message);
    else {
      const reference = `site-media/${path}`;
      const { data } = await supabase.storage.from("site-media").createSignedUrl(path, 3600);
      onChange(reference); setPreview(data?.signedUrl ?? "");
    }
    setUploading(false);
  }
  return <Field label={label}><div className="overflow-hidden rounded-2xl border border-brand-navy/12 bg-card"><div className="flex h-40 items-center justify-center bg-brand-navy/5">{preview ? <img src={preview} alt="Selected content" className="h-full w-full object-cover" /> : <ImagePlus className="h-8 w-8 text-brand-navy/25" />}</div><div className="flex items-center gap-2 border-t border-brand-navy/10 p-3"><label className="flex cursor-pointer items-center gap-2 rounded-lg bg-brand-navy px-3 py-2 text-xs font-semibold text-brand-cream">{uploading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}{uploading ? "Uploading…" : "Upload image"}<input type="file" accept="image/*" onChange={upload} disabled={uploading} className="hidden" /></label>{value && <button type="button" onClick={() => onChange("")} className="rounded-lg border border-brand-navy/10 p-2 text-brand-navy/50 hover:text-destructive" aria-label="Remove image"><Trash2 className="h-4 w-4" /></button>}<span className="ml-auto max-w-[45%] truncate text-[10px] text-brand-navy/35">{value}</span></div>{error && <p className="px-3 pb-3 text-xs text-destructive">{error}</p>}</div></Field>;
}

export function StringList({ label, items, onChange }) {
  return <Field label={label}><div className="space-y-2">{(items ?? []).map((item, index) => <div key={index} className="flex gap-2"><input aria-label={`${label} ${index + 1}`} value={item} onChange={(event) => onChange(items.map((old, i) => i === index ? event.target.value : old))} className="h-10 flex-1 rounded-xl border border-brand-navy/12 bg-card px-3 text-sm outline-none focus:border-brand-orange" /><button type="button" aria-label="Remove item" onClick={() => onChange(items.filter((_, i) => i !== index))} className="rounded-xl border border-brand-navy/10 px-3 text-brand-navy/45 hover:text-destructive"><X className="h-4 w-4" /></button></div>)}<button type="button" onClick={() => onChange([...(items ?? []), ""])} className="flex items-center gap-2 text-xs font-semibold text-brand-orange"><Plus className="h-4 w-4" />Add item</button></div></Field>;
}

export function ListControls({ index, total, onMove, onDelete }) {
  return <div className="flex items-center gap-1"><button type="button" disabled={index === 0} onClick={() => onMove(index, -1)} aria-label="Move up" className="rounded-lg p-2 text-brand-navy/45 hover:bg-brand-navy/5 disabled:opacity-20"><ArrowUp className="h-4 w-4" /></button><button type="button" disabled={index === total - 1} onClick={() => onMove(index, 1)} aria-label="Move down" className="rounded-lg p-2 text-brand-navy/45 hover:bg-brand-navy/5 disabled:opacity-20"><ArrowDown className="h-4 w-4" /></button><button type="button" onClick={onDelete} aria-label="Delete item" className="rounded-lg p-2 text-brand-navy/45 hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></button></div>;
}

export function EditorCard({ title, children, actions }) {
  return <section className="rounded-2xl border border-brand-navy/10 bg-card p-5 shadow-sm md:p-6"><div className="mb-5 flex items-center justify-between gap-3"><h3 className="font-display text-xl font-semibold">{title}</h3>{actions}</div>{children}</section>;
}

export function SaveBar({ saving, onSave, onCancel, published, onPublished }) {
  return <div className="sticky bottom-4 z-20 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-brand-navy/10 bg-brand-navy p-4 text-brand-cream shadow-xl"><div className="mr-auto"><p className="text-sm font-semibold">Ready to update the website?</p><p className="text-xs text-brand-cream/50">Review your changes, then save.</p></div>{onPublished && <Toggle checked={published} onChange={onPublished} label={published ? "Published" : "Hidden"} />}{onCancel && <button type="button" onClick={onCancel} className="rounded-xl border border-brand-cream/15 px-5 py-3 text-sm">Cancel</button>}<button type="button" disabled={saving} onClick={onSave} className="rounded-xl bg-brand-orange px-6 py-3 text-sm font-bold text-brand-navy disabled:opacity-50">{saving ? "Saving…" : "Save changes"}</button></div>;
}
