import { useRef, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowUpRight, Briefcase, CheckCircle2, Clock, LoaderCircle, MapPin, Minus, Plus } from "lucide-react";
import { submitInquiry } from "@/lib/responses.functions";
import { usePageSection } from "@/muftlo/SiteContent";
import { publicJobsQuery } from "@/muftlo/jobs-query";
import { OrbitVector, GridVector, SquiggleVector, PerkIcon, perkKinds } from "@/muftlo/ui/vectors";

const emptyForm = { fullName: "", email: "", contact: "", location: "", position: "", experience: "", company: "", currentCTC: "", expectedCTC: "", notice: "", resumeURL: "", portfolioURL: "", whyJoin: "", linkedin: "" };
const inputClass = "h-12 w-full min-w-0 rounded-xl border border-brand-cream/20 bg-brand-cream/5 px-4 text-sm text-brand-cream outline-hidden transition placeholder:text-brand-cream/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20";
const values = ["Ownership", "Curiosity", "Craft", "Speed", "Kindness", "Growth"];

export default function CareerPage() {
  const { content: header } = usePageSection("careers", "header");
  const culture = usePageSection("careers", "culture");
  const opportunities = usePageSection("careers", "opportunities");
  const application = usePageSection("careers", "application");
  const { data: jobs } = useSuspenseQuery(publicJobsQuery);
  const send = useServerFn(submitInquiry);
  const [openJob, setOpenJob] = useState(jobs[0]?.id ?? null);
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const positionRef = useRef(null);
  const update = (name, value) => setForm((old) => ({ ...old, [name]: value }));
  const roleNames = jobs.length ? jobs.map((job) => job.title) : header.roles ?? [];

  function chooseRole(role) {
    update("position", role);
    document.getElementById("apply")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    positionRef.current?.focus({ preventScroll: true });
  }
  async function handleSubmit(event) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const { fullName, email, contact, position, whyJoin, ...rest } = form;
      const result = await send({ data: { kind: "career", full_name: fullName, email, phone: contact, subject: position, message: whyJoin, details: rest } });
      if (!result.ok) setError(result.error); else { setSubmitted(true); setForm(emptyForm); }
    } catch { setError("Please check your details (links must start with https://) and try again."); }
    finally { setLoading(false); }
  }

  return <main className="bg-brand-cream text-brand-navy">
    {/* Opening */}
    <section aria-labelledby="careers-title" className="relative overflow-hidden px-6 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40">
      <GridVector className="pointer-events-none absolute -left-10 top-24 h-72 w-72 text-brand-navy/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]"><span className="size-2 animate-pulse rounded-full bg-brand-orange" />{header.eyebrow} · {jobs.length} open roles</p>
          <h1 id="careers-title" className="mt-7 font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold leading-[0.92] tracking-tight">
            {header.titleLineOne}<br /><span className="relative inline-block italic text-brand-orange">{header.titleAccent}<SquiggleVector className="absolute -bottom-3 left-0 h-5 w-full" /></span>
          </h1>
          <p className="mt-9 max-w-xl font-serif text-lg leading-8 text-brand-navy/70 md:text-xl">{header.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#opportunities" className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-4 text-sm font-semibold text-brand-cream transition hover:bg-brand-orange hover:text-brand-navy">{header.ctaLabel}<ArrowUpRight className="size-4" /></a>
            <a href="#why-join" className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 px-7 py-4 text-sm font-semibold transition hover:border-brand-navy">{header.secondaryLabel}<ArrowDown className="size-4" /></a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <OrbitVector className="w-full" />
          <div className="absolute -bottom-2 left-0 rounded-2xl bg-brand-navy px-5 py-4 text-brand-cream shadow-xl"><p className="font-display text-3xl">2</p><p className="text-xs text-brand-cream/60">Offices · Jaipur & Bengaluru</p></div>
          <div className="absolute right-0 top-6 rounded-2xl bg-brand-orange px-5 py-4 shadow-xl"><p className="font-display text-3xl">18+</p><p className="text-xs text-brand-navy/70">Services we build</p></div>
        </div>
      </div>
    </section>

    {/* Values ticker */}
    <div className="overflow-hidden border-y border-brand-navy bg-brand-navy py-5 text-brand-cream" aria-hidden="true">
      <div className="ticker-track flex w-max gap-10 whitespace-nowrap font-display text-3xl italic md:text-4xl">
        {[...values, ...values, ...values, ...values].map((value, i) => <span key={i} className="flex items-center gap-10">{value}<span className="text-brand-orange">✦</span></span>)}
      </div>
    </div>

    {/* Culture */}
    {culture.published !== false && <section id="why-join" className="scroll-mt-24 px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-16">
          <p className="font-display text-7xl text-brand-orange md:text-8xl">01</p>
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/55">{culture.content.eyebrow}</p><h2 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl">{culture.content.title}</h2><p className="mt-5 max-w-2xl font-serif text-lg leading-8 text-brand-navy/65">{culture.content.description}</p></div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {(culture.content.items ?? []).map((item, index) => <article key={index} className={`group relative overflow-hidden rounded-3xl border border-brand-navy/10 p-8 transition duration-500 hover:-translate-y-1 ${index === 1 ? "bg-brand-navy text-brand-cream" : "bg-white/70"}`}>
            <div className={`inline-flex rounded-2xl p-3 ${index === 1 ? "bg-brand-cream" : "bg-brand-orange/15"}`}><PerkIcon kind={perkKinds[index % perkKinds.length]} /></div>
            <h3 className="mt-8 font-display text-2xl">{item.title}</h3>
            <p className={`mt-3 text-sm leading-7 ${index === 1 ? "text-brand-cream/65" : "text-brand-navy/65"}`}>{item.description}</p>
            <span className="absolute right-6 top-6 font-display text-5xl opacity-10">{String(index + 1).padStart(2, "0")}</span>
          </article>)}
        </div>
        {culture.content.image && <img src={culture.content.image} alt={culture.content.imageAlt} loading="lazy" className="mt-5 aspect-[21/8] w-full rounded-3xl object-cover" />}
      </div>
    </section>}

    {/* Openings */}
    {opportunities.published !== false && <section id="opportunities" className="scroll-mt-24 border-t border-brand-navy/10 px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-16"><p className="font-display text-7xl text-brand-orange md:text-8xl">02</p><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/55">{opportunities.content.eyebrow}</p><h2 className="mt-3 font-display text-4xl md:text-6xl">{opportunities.content.title}</h2><p className="mt-4 max-w-xl font-serif text-lg text-brand-navy/65">{opportunities.content.description}</p></div></div>
        <div className="mt-14 space-y-4">
          {jobs.map((job, index) => {
            const open = openJob === job.id;
            return <article key={job.id} className={`overflow-hidden rounded-3xl border transition ${open ? "border-brand-navy bg-white" : "border-brand-navy/10 bg-white/50 hover:border-brand-navy/40"}`}>
              <button type="button" onClick={() => setOpenJob(open ? null : job.id)} aria-expanded={open} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-6 text-left md:p-8">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">{String(index + 1).padStart(2, "0")} · {job.department}</p>
                  <h3 className="mt-2 font-display text-2xl md:text-4xl">{job.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-brand-navy/70">{job.location && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1.5"><MapPin className="size-3.5" />{job.location}</span>}<span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1.5"><Briefcase className="size-3.5" />{job.employment_type}</span>{job.experience && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1.5"><Clock className="size-3.5" />{job.experience}</span>}</div>
                </div>
                <span className={`grid size-12 shrink-0 place-items-center rounded-full transition ${open ? "bg-brand-orange" : "bg-brand-navy text-brand-cream"}`}>{open ? <Minus className="size-5" /> : <Plus className="size-5" />}</span>
              </button>
              {open && <div className="grid gap-8 border-t border-brand-navy/10 p-6 md:grid-cols-[1fr_1fr_auto] md:p-8">
                <div><p className="font-serif text-base leading-7 text-brand-navy/75">{job.summary}</p></div>
                <div className="space-y-6">
                  {[["What you’ll do", job.responsibilities], ["What you bring", job.requirements]].map(([title, list]) => Array.isArray(list) && list.length > 0 && <div key={title}><h4 className="text-xs font-bold uppercase tracking-[0.16em]">{title}</h4><ul className="mt-3 space-y-2">{list.map((line, i) => <li key={i} className="flex gap-2 text-sm leading-6 text-brand-navy/70"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-orange" />{String(line)}</li>)}</ul></div>)}
                </div>
                <button type="button" onClick={() => chooseRole(job.title)} className="inline-flex h-12 items-center gap-2 self-start rounded-full bg-brand-navy px-6 text-sm font-semibold text-brand-cream transition hover:bg-brand-orange hover:text-brand-navy">{opportunities.content.applyLabel}<ArrowUpRight className="size-4" /></button>
              </div>}
            </article>;
          })}
          {!jobs.length && <p className="rounded-3xl border border-dashed border-brand-navy/20 p-10 text-center font-serif text-lg text-brand-navy/60">{opportunities.content.emptyText}</p>}
        </div>
      </div>
    </section>}

    {/* Application */}
    {application.published !== false && <section id="apply" className="relative scroll-mt-24 overflow-hidden bg-brand-navy px-6 py-20 text-brand-cream md:px-8 md:py-28">
      <GridVector className="pointer-events-none absolute -right-10 top-10 h-80 w-80 text-brand-cream/10" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-display text-7xl text-brand-orange md:text-8xl">03</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">{application.content.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight md:text-6xl">{application.content.title}</h2>
          <p className="mt-5 max-w-sm font-serif text-lg leading-8 text-brand-cream/65">{application.content.description}</p>
          <div className="mt-12"><h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cream/60">{application.content.processTitle}</h3>
            <ol className="relative mt-6 space-y-6 border-l border-dashed border-brand-cream/25 pl-8">{(application.content.steps ?? []).map((step, index) => <li key={index} className="relative text-sm leading-6 text-brand-cream/75"><span className="absolute -left-[45px] grid size-8 place-items-center rounded-full bg-brand-orange text-xs font-bold text-brand-navy">{index + 1}</span>{step}</li>)}</ol>
          </div>
        </div>
        {submitted ? <div role="status" className="self-start rounded-3xl border border-brand-cream/15 bg-brand-cream/5 p-10"><CheckCircle2 className="size-12 text-brand-orange" /><h3 className="mt-5 font-display text-4xl">{application.content.successTitle}</h3><p className="mt-4 text-sm leading-7 text-brand-cream/65">{application.content.successText}</p><button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange" onClick={() => setSubmitted(false)}>Send another application<ArrowUpRight className="size-4" /></button></div>
        : <form onSubmit={handleSubmit} className="space-y-8 rounded-3xl border border-brand-cream/10 bg-brand-cream/[0.03] p-6 md:p-10">
          <Fieldset n="01" title="About you"><Input name="fullName" label="Full name" value={form.fullName} onChange={update} autoComplete="name" required /><Input name="email" label="Email address" type="email" value={form.email} onChange={update} autoComplete="email" required /><Input name="contact" label="Contact number" type="tel" value={form.contact} onChange={update} autoComplete="tel" required /><Input name="location" label="Current location" value={form.location} onChange={update} /></Fieldset>
          <Fieldset n="02" title="Your experience"><label className="block"><span className="mb-2 block text-xs text-brand-cream/75">Interested role</span><select ref={positionRef} name="position" value={form.position} onChange={(event) => update("position", event.target.value)} className={inputClass} required><option value="">Select role</option>{roleNames.map((role, index) => <option key={index} value={role}>{role}</option>)}<option value="General application">General application</option></select></label><Select name="experience" label="Experience" options={["Fresher", "1 Year", "2 Years", "3 Years", "4+ Years"]} value={form.experience} onChange={update} /><Input name="company" label="Current company" value={form.company} onChange={update} /><Select name="notice" label="Notice period" options={["Immediate", "1 week", "15 days", "30 days", "60 days", "90 days"]} value={form.notice} onChange={update} /><Input name="currentCTC" label="Current CTC" value={form.currentCTC} onChange={update} /><Input name="expectedCTC" label="Expected CTC" value={form.expectedCTC} onChange={update} /></Fieldset>
          <Fieldset n="03" title="Your work"><Input name="resumeURL" label="Résumé link" type="url" placeholder="https://" value={form.resumeURL} onChange={update} required /><Input name="portfolioURL" label="Portfolio link (optional)" type="url" placeholder="https://" value={form.portfolioURL} onChange={update} /><div className="sm:col-span-2"><Input name="linkedin" label="LinkedIn profile (optional)" type="url" placeholder="https://" value={form.linkedin} onChange={update} /></div><label className="block sm:col-span-2"><span className="mb-2 block text-xs text-brand-cream/75">Tell us about yourself</span><textarea name="whyJoin" value={form.whyJoin} onChange={(event) => update("whyJoin", event.target.value)} rows={4} className={`${inputClass} h-auto py-3`} /></label></Fieldset>
          {error && <p role="alert" className="text-sm text-brand-orange">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-cream/15 pt-6"><p className="max-w-xs text-xs leading-6 text-brand-cream/50">{application.content.note}</p><button type="submit" disabled={loading} className="inline-flex h-13 items-center gap-2 rounded-full bg-brand-orange px-8 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-cream disabled:opacity-60">{loading ? "Sending…" : application.content.submitLabel}{loading ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowUpRight className="size-4" />}</button></div>
        </form>}
      </div>
    </section>}
  </main>;
}
function Fieldset({ n, title, children }) {
  return <fieldset><legend className="mb-5 flex w-full items-baseline gap-3 border-b border-brand-cream/15 pb-4"><span className="font-display text-2xl text-brand-orange">{n}</span><span className="text-sm font-semibold">{title}</span></legend><div className="grid gap-5 sm:grid-cols-2">{children}</div></fieldset>;
}
function Input({ name, label, value, onChange, type = "text", ...props }) {
  return <label className="block"><span className="mb-2 block text-xs text-brand-cream/75">{label}</span><input name={name} type={type} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass} {...props} /></label>;
}
function Select({ name, label, options, value, onChange }) {
  return <label className="block"><span className="mb-2 block text-xs text-brand-cream/75">{label}</span><select name={name} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass}><option value="">Select {label.toLowerCase()}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}
