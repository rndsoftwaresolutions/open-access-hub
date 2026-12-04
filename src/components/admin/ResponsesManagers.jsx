import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Briefcase, ExternalLink, Mail, MessageCircle, Phone, Plus, Sparkles, Trash2, Inbox } from "lucide-react";
import { getAdminResponses, updateInquiryStatus, deleteInquiry, saveJobPost, deleteJobPost } from "@/lib/responses.functions";
import { EditorCard, SaveBar, StringList, TextArea, TextInput } from "./EditorFields";

const kinds = { all: "All", interest: "Interested", contact: "Contact us", career: "Career" };
const kindIcon = { interest: Sparkles, contact: MessageCircle, career: Briefcase };
const statusStyle = { new: "bg-brand-orange text-brand-navy", contacted: "bg-brand-navy/10", closed: "bg-brand-navy/5 text-brand-navy/40" };
const labels = { company: "Company", social: "Social / website", foundUsVia: "Found us via", location: "Location", experience: "Experience", currentCTC: "Current CTC", expectedCTC: "Expected CTC", notice: "Notice period", resumeURL: "Résumé", portfolioURL: "Portfolio", linkedin: "LinkedIn" };

function useResponses() {
  const load = useServerFn(getAdminResponses);
  return useQuery({ queryKey: ["admin-responses"], queryFn: () => load() });
}

export function ResponsesManager() {
  const { data, isPending, error } = useResponses();
  const queryClient = useQueryClient();
  const setStatus = useServerFn(updateInquiryStatus);
  const remove = useServerFn(deleteInquiry);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin-responses"] });
  const statusMut = useMutation({ mutationFn: (v) => setStatus({ data: v }), onSuccess: refresh, onError: (e) => toast.error(e.message) });
  const deleteMut = useMutation({ mutationFn: (id) => remove({ data: { id } }), onSuccess: () => { setSelected(null); refresh(); toast.success("Response deleted"); }, onError: (e) => toast.error(e.message) });
  const list = useMemo(() => (data?.inquiries ?? []).filter((r) => filter === "all" || r.kind === filter), [data, filter]);
  if (isPending) return <p className="text-sm text-brand-navy/50">Loading responses…</p>;
  if (error) return <p className="text-sm text-destructive">Responses could not be loaded.</p>;
  const all = data.inquiries;
  const current = list.find((r) => r.id === selected) ?? list[0];
  return <div className="space-y-6">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Object.entries(kinds).map(([key, label]) => { const count = key === "all" ? all.length : all.filter((r) => r.kind === key).length; const fresh = all.filter((r) => (key === "all" || r.kind === key) && r.status === "new").length; return <button key={key} onClick={() => { setFilter(key); setSelected(null); }} className={`rounded-2xl border p-5 text-left transition ${filter === key ? "border-brand-orange bg-brand-orange/10" : "border-brand-navy/10 bg-card hover:border-brand-orange/40"}`}><p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-navy/50">{label}</p><p className="mt-3 font-display text-4xl">{count}</p><p className="mt-1 text-xs text-brand-orange">{fresh} new</p></button>; })}</div>
    {!list.length ? <div className="rounded-2xl border border-dashed border-brand-navy/15 bg-card p-12 text-center"><Inbox className="mx-auto size-10 text-brand-navy/25" /><p className="mt-4 font-display text-xl">No responses yet</p><p className="mt-1 text-sm text-brand-navy/50">Messages from the website forms will appear here.</p></div> :
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="divide-y divide-brand-navy/8 overflow-hidden rounded-2xl border border-brand-navy/10 bg-card">{list.map((r) => { const Icon = kindIcon[r.kind]; return <button key={r.id} onClick={() => setSelected(r.id)} className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4 text-left transition ${current?.id === r.id ? "bg-brand-orange/10" : "hover:bg-brand-navy/[0.03]"}`}><span className="grid size-10 place-items-center rounded-xl bg-brand-navy/5"><Icon className="size-4 text-brand-orange" /></span><span className="min-w-0"><span className="block truncate text-sm font-semibold">{r.full_name}</span><span className="block truncate text-xs text-brand-navy/50">{kinds[r.kind]} · {r.subject || r.email}</span></span><span className="text-right"><span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${statusStyle[r.status]}`}>{r.status}</span><span className="mt-1 block text-[10px] text-brand-navy/40">{new Date(r.created_at).toLocaleDateString()}</span></span></button>; })}</div>
      {current && <EditorCard title={current.full_name} actions={<button aria-label="Delete response" onClick={() => { if (confirm("Delete this response?")) deleteMut.mutate(current.id); }} className="rounded-lg p-2 text-brand-navy/45 hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-4" /></button>}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-orange">{kinds[current.kind]} · {new Date(current.created_at).toLocaleString()}</p>
        {current.subject && <p className="mt-3 font-display text-2xl">{current.subject}</p>}
        <div className="mt-5 flex flex-wrap gap-2">{current.email && <a href={`mailto:${current.email}`} className="inline-flex items-center gap-2 rounded-xl border border-brand-navy/10 px-3 py-2 text-sm"><Mail className="size-4" />{current.email}</a>}{current.phone && <a href={`tel:${current.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-brand-navy/10 px-3 py-2 text-sm"><Phone className="size-4" />{current.phone}</a>}{current.phone && <a href={`https://wa.me/${current.phone.replace(/\D/g, "").replace(/^0/, "91")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-3 py-2 text-sm font-semibold text-white"><MessageCircle className="size-4" />WhatsApp</a>}</div>
        {current.message && <p className="mt-6 whitespace-pre-wrap rounded-xl bg-brand-navy/[0.03] p-4 text-sm leading-7">{current.message}</p>}
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">{Object.entries(current.details ?? {}).filter(([, v]) => v).map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-navy/45">{labels[k] ?? k}</dt><dd className="mt-1 break-words text-sm">{String(v).startsWith("http") ? <a href={String(v)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand-orange underline">Open link<ExternalLink className="size-3" /></a> : String(v)}</dd></div>)}</dl>
        <div className="mt-6 flex flex-wrap gap-2 border-t border-brand-navy/10 pt-5">{["new", "contacted", "closed"].map((s) => <button key={s} disabled={statusMut.isPending} onClick={() => statusMut.mutate({ id: current.id, status: s })} className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${current.status === s ? "bg-brand-navy text-brand-cream" : "border border-brand-navy/10"}`}>{s === "new" ? "Mark new" : s}</button>)}</div>
      </EditorCard>}
    </div>}
  </div>;
}

const blankJob = { title: "", department: "", location: "Jaipur", employment_type: "Full-time", experience: "", summary: "", responsibilities: [], requirements: [], published: true, sort_order: 0 };

export function JobsManager() {
  const { data, isPending } = useResponses();
  const queryClient = useQueryClient();
  const save = useServerFn(saveJobPost);
  const remove = useServerFn(deleteJobPost);
  const [draft, setDraft] = useState(null);
  const refresh = () => Promise.all([queryClient.invalidateQueries({ queryKey: ["admin-responses"] }), queryClient.invalidateQueries({ queryKey: ["public-jobs"] })]);
  const saveMut = useMutation({ mutationFn: (job) => save({ data: job }), onSuccess: async () => { await refresh(); setDraft(null); toast.success("Job saved"); }, onError: () => toast.error("Please add a job title and try again.") });
  const deleteMut = useMutation({ mutationFn: (id) => remove({ data: { id } }), onSuccess: async () => { await refresh(); toast.success("Job removed"); }, onError: (e) => toast.error(e.message) });
  if (isPending) return <p className="text-sm text-brand-navy/50">Loading jobs…</p>;
  const jobs = data?.jobs ?? [];
  if (draft) {
    const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));
    return <div><EditorCard title={draft.id ? "Edit job post" : "New job post"}><div className="grid gap-5 md:grid-cols-2"><TextInput label="Job title" value={draft.title} onChange={set("title")} required /><TextInput label="Team / department" value={draft.department} onChange={set("department")} /><TextInput label="Location" value={draft.location} onChange={set("location")} /><TextInput label="Job type" value={draft.employment_type} onChange={set("employment_type")} placeholder="Full-time, Internship…" /><TextInput label="Experience" value={draft.experience} onChange={set("experience")} placeholder="1–3 years" /><TextInput label="Order (lower shows first)" type="number" value={draft.sort_order} onChange={(v) => set("sort_order")(Number(v) || 0)} /><div className="md:col-span-2"><TextArea label="Summary" value={draft.summary} onChange={set("summary")} /></div><StringList label="Responsibilities" items={draft.responsibilities} onChange={set("responsibilities")} /><StringList label="Requirements" items={draft.requirements} onChange={set("requirements")} /></div></EditorCard>
      <SaveBar saving={saveMut.isPending} onSave={() => { const { id, title, department, location, employment_type, experience, summary, responsibilities, requirements, published, sort_order } = draft; saveMut.mutate({ ...(id ? { id } : {}), title, department, location, employment_type, experience, summary, responsibilities: (responsibilities ?? []).filter(Boolean), requirements: (requirements ?? []).filter(Boolean), published, sort_order }); }} onCancel={() => setDraft(null)} published={draft.published} onPublished={set("published")} /></div>;
  }
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-brand-navy/60">{jobs.filter((j) => j.published).length} live on the Careers page · {jobs.length} total</p><button onClick={() => setDraft(blankJob)} className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-brand-navy"><Plus className="size-4" />Post a job</button></div>
    <div className="grid gap-4 md:grid-cols-2">{jobs.map((job) => <article key={job.id} className="rounded-2xl border border-brand-navy/10 bg-card p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-orange">{job.department}</p><h3 className="mt-1 font-display text-xl">{job.title}</h3><p className="mt-1 text-xs text-brand-navy/50">{job.location} · {job.employment_type} · {job.experience}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${job.published ? "bg-brand-orange/20" : "bg-brand-navy/5 text-brand-navy/40"}`}>{job.published ? "Live" : "Hidden"}</span></div><div className="mt-5 flex gap-2"><button onClick={() => setDraft(job)} className="rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-brand-cream">Edit</button><button onClick={() => { if (confirm(`Delete “${job.title}”?`)) deleteMut.mutate(job.id); }} className="rounded-xl border border-brand-navy/10 px-4 py-2 text-sm hover:text-destructive">Delete</button></div></article>)}</div>
  </div>;
}
