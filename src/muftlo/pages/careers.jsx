import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, Clock, LoaderCircle, MapPin, Minus, Plus } from "lucide-react";
import { submitInquiry } from "@/lib/responses.functions";
import { usePageSection } from "@/muftlo/SiteContent";
import { publicJobsQuery } from "@/muftlo/jobs-query";
import { CareerPortrait, CultureSketch } from "@/muftlo/Careers/CareerArt";
import { PerkIcon, perkKinds } from "@/muftlo/ui/vectors";

const emptyForm = { fullName: "", email: "", contact: "", location: "", position: "", experience: "", company: "", currentCTC: "", expectedCTC: "", notice: "", resumeURL: "", portfolioURL: "", whyJoin: "", linkedin: "" };
const inputClass = "h-12 w-full min-w-0 rounded-xl border border-brand-navy/15 bg-card px-4 text-sm text-brand-navy outline-hidden transition placeholder:text-brand-navy/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15";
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
    <section aria-labelledby="careers-title" className="relative overflow-hidden bg-brand-navy px-6 pb-20 pt-32 text-brand-cream md:px-8 md:pb-24 md:pt-40">
      <div className="pointer-events-none absolute -left-24 bottom-0 size-96 rounded-full border border-brand-cream/10" aria-hidden="true" /><div className="pointer-events-none absolute -left-40 bottom-0 size-[32rem] rounded-full border border-brand-cream/5" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange"><span className="h-px w-10 bg-brand-orange" />{header.eyebrow}</p>
          <h1 id="careers-title" className="mt-7 font-display text-[clamp(3.5rem,6.5vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.045em]">{header.titleLineOne}<br /><em className="font-medium text-brand-orange">{header.titleAccent}</em></h1>
          <p className="mt-7 max-w-lg font-serif text-lg leading-8 text-brand-cream/65 md:text-xl">{header.description}</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#opportunities" className="inline-flex items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">{header.ctaLabel}<ArrowDown className="size-4" /></a><a href="#why-join" className="inline-flex items-center gap-3 rounded-full border border-brand-cream/25 px-7 py-4 text-sm font-semibold transition hover:border-brand-orange hover:text-brand-orange">{header.secondaryLabel}<ArrowUpRight className="size-4" /></a></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.85, delay: 0.1 }}><CareerPortrait image={header.image} alt={header.imageAlt} /></motion.div>
      </div>
      <div className="relative mx-auto mt-16 flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-4 border-t border-brand-cream/15 pt-6 text-xs text-brand-cream/55"><span><strong className="mr-2 font-display text-2xl font-normal text-brand-orange">{jobs.length}</strong> open {jobs.length === 1 ? "role" : "roles"}</span><span><strong className="mr-2 font-display text-2xl font-normal text-brand-orange">2</strong> creative offices</span><span className="inline-flex items-center gap-2"><MapPin className="size-3.5 text-brand-orange" />Jaipur & Bengaluru</span><a href="#opportunities" className="ml-auto inline-flex items-center gap-2 font-semibold text-brand-cream">See where you fit <ArrowRight className="size-4 text-brand-orange" /></a></div>
    </section>

    <div className="overflow-hidden bg-brand-orange py-4 text-brand-navy" aria-label="Our values"><div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap">{[...values, ...values, ...values, ...values].map((value, i) => <span key={i} className="flex items-center gap-8 font-display text-xl italic"><span>{value}</span><span className="font-sans text-xs not-italic">✦</span></span>)}</div></div>

    {culture.published !== false && <section id="why-join" className="scroll-mt-24 px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">{culture.content.eyebrow}</p><h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.04] tracking-tight md:text-6xl">{culture.content.title}</h2></div><p className="max-w-xl font-serif text-lg leading-8 text-brand-navy/65 lg:justify-self-end">{culture.content.description}</p></div>
        <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-brand-orange/15">
            {culture.content.image && <img src={culture.content.image} alt={culture.content.imageAlt} loading="lazy" className="absolute inset-0 size-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-7 text-brand-cream"><p className="max-w-60 font-display text-2xl leading-tight">Good work starts with<br /><em className="text-brand-orange">feeling good at work.</em></p><CultureSketch /></div>
          </div>
          <div>{(culture.content.items ?? []).map((item, index) => <article key={index} className="group grid grid-cols-[auto_1fr] gap-5 border-t border-brand-navy/15 py-7 last:border-b md:gap-7"><span className="grid size-14 place-items-center rounded-2xl bg-brand-orange/15 transition group-hover:bg-brand-orange"><PerkIcon kind={perkKinds[index % perkKinds.length]} className="size-10" /></span><div><div className="flex items-baseline justify-between gap-4"><h3 className="font-display text-2xl md:text-3xl">{item.title}</h3><span className="font-display text-sm italic text-brand-orange">0{index + 1}</span></div><p className="mt-3 max-w-lg text-sm leading-7 text-brand-navy/60">{item.description}</p></div></article>)}</div>
        </div>
      </div>
    </section>}

    {opportunities.published !== false && <section id="opportunities" className="scroll-mt-24 border-t border-brand-navy/10 bg-brand-orange/[0.07] px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.62fr_1.38fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start"><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">{opportunities.content.eyebrow}</p><h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">{opportunities.content.title}</h2><p className="mt-5 max-w-sm font-serif text-lg leading-8 text-brand-navy/60">{opportunities.content.description}</p><div className="mt-8 hidden items-center gap-3 text-xs font-semibold text-brand-navy/45 lg:flex"><span className="size-2 rounded-full bg-brand-orange" />{jobs.length} opportunities to explore</div></div>
        <div>{jobs.map((job, index) => {
          const open = openJob === job.id;
          return <article key={job.id} className="border-t border-brand-navy/20 last:border-b">
            <button type="button" onClick={() => setOpenJob(open ? null : job.id)} aria-expanded={open} className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-7 text-left md:py-9">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-orange">{String(index + 1).padStart(2, "0")} · {job.department}</p><h3 className="mt-2 font-display text-3xl transition group-hover:text-brand-orange md:text-4xl">{job.title}</h3><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-navy/55">{job.location && <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-brand-orange" />{job.location}</span>}<span className="inline-flex items-center gap-1.5"><Briefcase className="size-3.5 text-brand-orange" />{job.employment_type}</span>{job.experience && <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5 text-brand-orange" />{job.experience}</span>}</div></div>
              <span className={`grid size-12 shrink-0 place-items-center rounded-full border transition ${open ? "rotate-180 border-brand-orange bg-brand-orange" : "border-brand-navy/20 group-hover:border-brand-navy"}`}>{open ? <Minus className="size-5" /> : <Plus className="size-5" />}</span>
            </button>
            {open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="pb-9"><div className="rounded-[1.75rem] bg-card p-6 shadow-sm md:p-8"><p className="max-w-2xl font-serif text-lg leading-8 text-brand-navy/70">{job.summary}</p><div className="mt-7 grid gap-8 md:grid-cols-2">{[["What you’ll do", job.responsibilities], ["What you bring", job.requirements]].map(([title, list]) => Array.isArray(list) && list.length > 0 && <div key={title}><h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-navy/45">{title}</h4><ul className="mt-4 space-y-3">{list.map((line, i) => <li key={i} className="flex gap-2.5 text-sm leading-6 text-brand-navy/65"><CheckCircle2 className="mt-1 size-4 shrink-0 text-brand-orange" />{String(line)}</li>)}</ul></div>)}</div><button type="button" onClick={() => chooseRole(job.title)} className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-semibold text-brand-cream transition hover:bg-brand-orange hover:text-brand-navy">{opportunities.content.applyLabel}<ArrowUpRight className="size-4" /></button></div></motion.div>}
          </article>;
        })}{!jobs.length && <div className="border-y border-brand-navy/20 py-14 text-center"><p className="font-display text-3xl">No open roles. Still say hello.</p><p className="mx-auto mt-3 max-w-md font-serif text-lg leading-8 text-brand-navy/60">{opportunities.content.emptyText}</p><a href="#apply" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">Introduce yourself <ArrowDown className="size-4" /></a></div>}</div>
      </div>
    </section>}

    {application.published !== false && <section id="apply" className="relative scroll-mt-24 overflow-hidden bg-brand-navy px-6 py-20 text-brand-cream md:px-8 md:py-28">
      <span className="pointer-events-none absolute -bottom-20 -left-5 font-display text-[16rem] font-bold leading-none text-brand-cream/[0.025]" aria-hidden="true">R&D</span>
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start"><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">{application.content.eyebrow}</p><h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">{application.content.title}</h2><p className="mt-5 max-w-sm font-serif text-lg leading-8 text-brand-cream/60">{application.content.description}</p><div className="mt-12"><h3 className="font-display text-xl text-brand-orange">{application.content.processTitle}</h3><ol className="mt-6 space-y-0">{(application.content.steps ?? []).map((step, index) => <li key={index} className="grid grid-cols-[28px_1fr] gap-4 border-t border-brand-cream/15 py-5 text-sm leading-6 text-brand-cream/60 last:border-b"><span className="font-display text-sm italic text-brand-orange">0{index + 1}</span>{step}</li>)}</ol></div></div>
        {submitted ? <div role="status" className="self-start rounded-[2rem] bg-brand-cream p-10 text-brand-navy md:p-14"><span className="grid size-16 place-items-center rounded-full bg-brand-orange"><CheckCircle2 className="size-8" /></span><h3 className="mt-8 font-display text-4xl md:text-5xl">{application.content.successTitle}</h3><p className="mt-4 max-w-md font-serif text-lg leading-8 text-brand-navy/60">{application.content.successText}</p><button type="button" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-orange" onClick={() => setSubmitted(false)}>Send another application<ArrowUpRight className="size-4" /></button></div>
        : <form onSubmit={handleSubmit} className="space-y-9 rounded-[2rem] bg-brand-cream p-6 text-brand-navy shadow-2xl md:p-10">
          <Fieldset n="01" title="First, the essentials"><Input name="fullName" label="Full name" value={form.fullName} onChange={update} autoComplete="name" required /><Input name="email" label="Email address" type="email" value={form.email} onChange={update} autoComplete="email" required /><Input name="contact" label="Contact number" type="tel" value={form.contact} onChange={update} autoComplete="tel" required /><Input name="location" label="Current location" value={form.location} onChange={update} /></Fieldset>
          <Fieldset n="02" title="Your experience"><label className="block"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">Interested role</span><select ref={positionRef} name="position" value={form.position} onChange={(event) => update("position", event.target.value)} className={inputClass} required><option value="">Select role</option>{roleNames.map((role, index) => <option key={index} value={role}>{role}</option>)}<option value="General application">General application</option></select></label><Select name="experience" label="Experience" options={["Fresher", "1 Year", "2 Years", "3 Years", "4+ Years"]} value={form.experience} onChange={update} /><Input name="company" label="Current company" value={form.company} onChange={update} /><Select name="notice" label="Notice period" options={["Immediate", "1 week", "15 days", "30 days", "60 days", "90 days"]} value={form.notice} onChange={update} /><Input name="currentCTC" label="Current CTC" value={form.currentCTC} onChange={update} /><Input name="expectedCTC" label="Expected CTC" value={form.expectedCTC} onChange={update} /></Fieldset>
          <Fieldset n="03" title="Show us what you do"><Input name="resumeURL" label="Résumé link" type="url" placeholder="https://" value={form.resumeURL} onChange={update} required /><Input name="portfolioURL" label="Portfolio link (optional)" type="url" placeholder="https://" value={form.portfolioURL} onChange={update} /><div className="sm:col-span-2"><Input name="linkedin" label="LinkedIn profile (optional)" type="url" placeholder="https://" value={form.linkedin} onChange={update} /></div><label className="block sm:col-span-2"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">Tell us about yourself</span><textarea name="whyJoin" value={form.whyJoin} onChange={(event) => update("whyJoin", event.target.value)} rows={4} className={`${inputClass} h-auto py-3`} /></label></Fieldset>
          {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-navy/15 pt-6"><p className="max-w-xs text-xs leading-6 text-brand-navy/45">{application.content.note}</p><button type="submit" disabled={loading} className="inline-flex items-center gap-3 rounded-full bg-brand-orange px-8 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-navy hover:text-brand-cream disabled:opacity-60">{loading ? "Sending…" : application.content.submitLabel}{loading ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowUpRight className="size-4" />}</button></div>
        </form>}
      </div>
    </section>}
  </main>;
}

function Fieldset({ n, title, children }) {
  return <fieldset><legend className="mb-5 flex w-full items-baseline gap-3 border-b border-brand-navy/15 pb-4"><span className="font-display text-lg italic text-brand-orange">{n}</span><span className="font-display text-xl font-semibold">{title}</span></legend><div className="grid gap-5 sm:grid-cols-2">{children}</div></fieldset>;
}
function Input({ name, label, value, onChange, type = "text", ...props }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">{label}</span><input name={name} type={type} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass} {...props} /></label>;
}
function Select({ name, label, options, value, onChange }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">{label}</span><select name={name} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass}><option value="">Select {label.toLowerCase()}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}
