import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Handshake,
  Lightbulb,
  LoaderCircle,
  MapPin,
  MessagesSquare,
  Minus,
  Plus,
  Rocket,
  Send,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { submitInquiry } from "@/lib/responses.functions";
import Link from "@/muftlo/next/link";
import { usePageSection } from "@/muftlo/SiteContent";
import { publicJobsQuery } from "@/muftlo/jobs-query";

const emptyForm = { fullName: "", email: "", contact: "", location: "", position: "", experience: "", company: "", currentCTC: "", expectedCTC: "", notice: "", resumeURL: "", portfolioURL: "", whyJoin: "", linkedin: "" };
const inputClass = "h-12 w-full min-w-0 rounded-xl border border-brand-navy/15 bg-paper px-4 text-sm text-brand-navy outline-hidden transition placeholder:text-brand-navy/35 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15";
const perks = [
  { icon: Rocket, title: "Grow Your Skills", text: "Continuous learning and development." },
  { icon: Lightbulb, title: "Work on Innovation", text: "Be a part of cutting-edge projects." },
  { icon: Users, title: "Collaborative Culture", text: "Work with a passionate and talented team." },
  { icon: Trophy, title: "Grow Together", text: "Your success is our success." },
];
const hiringSteps = [
  { icon: Send, title: "Apply", text: "Send us your application." },
  { icon: MessagesSquare, title: "Interview", text: "Let’s get to know each other." },
  { icon: ClipboardCheck, title: "Assessment", text: "Show us your skills." },
  { icon: Handshake, title: "Welcome Aboard!", text: "Start your journey with R&D." },
];

export default function CareerPage() {
  const { content: header } = usePageSection("careers", "header");
  const culture = usePageSection("careers", "culture");
  const opportunities = usePageSection("careers", "opportunities");
  const application = usePageSection("careers", "application");
  const { data: jobs } = useSuspenseQuery(publicJobsQuery);
  const send = useServerFn(submitInquiry);
  const [openJob, setOpenJob] = useState(null);
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const update = (name, value) => setForm((old) => ({ ...old, [name]: value }));
  const roleNames = jobs.length ? jobs.map((job) => job.title) : header.roles ?? [];

  useEffect(() => {
    if (!applicationOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => { if (event.key === "Escape") setApplicationOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [applicationOpen]);

  function openApplication(role = "") {
    if (role) update("position", role);
    setError("");
    setSubmitted(false);
    setApplicationOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { fullName, email, contact, position, whyJoin, ...rest } = form;
      const result = await send({ data: { kind: "career", full_name: fullName, email, phone: contact, subject: position, message: whyJoin, details: rest } });
      if (!result.ok) setError(result.error);
      else { setSubmitted(true); setForm(emptyForm); }
    } catch {
      setError("Please check your details (links must start with https://) and try again.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="bg-brand-cream text-brand-navy">
    <section aria-labelledby="careers-title" className="relative isolate flex min-h-[690px] items-center overflow-hidden bg-brand-navy px-6 pb-32 pt-36 text-brand-cream md:px-8 md:pt-40">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[55%]" aria-hidden="true">
        {header.image && <img src={header.image} alt="" className="size-full object-cover object-center" />}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/75 to-brand-navy/10 lg:via-brand-navy/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-transparent to-brand-navy/25" />
      </div>
      <svg className="pointer-events-none absolute inset-y-0 left-[42%] hidden h-full w-40 text-brand-navy lg:block" viewBox="0 0 160 700" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h160v700H78L0 430V0Z" fill="currentColor" /><path d="m33 700 95-285" fill="none" stroke="var(--color-brand-orange)" strokeWidth="2" /></svg>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange"><span className="h-0.5 w-9 bg-brand-orange" />Careers</p>
          <h1 id="careers-title" className="mt-7 font-display text-[clamp(3.3rem,5.6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">{header.heroTitle ?? "Build Your Future."}<br /><span className="sm:whitespace-nowrap"><span className="text-brand-cream">Create </span><em className="font-medium text-brand-orange">{header.heroAccent ?? "What’s Next."}</em></span></h1>
          <p className="mt-7 max-w-lg font-serif text-lg leading-8 text-brand-cream/75 md:text-xl">{header.heroDescription ?? "Join a team that believes in innovation, collaboration and constant growth."}</p>
          <a href="#opportunities" className="mt-9 inline-flex items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy shadow-lg shadow-brand-navy/20 transition hover:-translate-y-0.5 hover:bg-brand-cream">Explore Openings <ArrowRight className="size-4" /></a>
        </div>
      </motion.div>
      <svg className="absolute -bottom-px left-0 z-20 h-24 w-full text-brand-cream sm:h-28" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 85C290 2 593 11 843 62c226 46 408 41 597-28v96H0V85Z" fill="currentColor" /></svg>
    </section>

    <section id="why-join" className="relative overflow-hidden px-6 pb-20 pt-8 md:px-8 md:pb-24">
      <DotField className="left-0 top-16 hidden xl:block" /><DotField className="right-0 top-16 hidden xl:block" />
      <div className="mx-auto max-w-6xl text-center">
        <SectionEyebrow>Why join R&D?</SectionEyebrow>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">More Than Just a Workplace</h2>
        <p className="mx-auto mt-4 max-w-2xl font-serif text-lg leading-8 text-brand-navy/65">At R&D, you’ll find the perfect blend of challenging work, a supportive team and opportunities to grow your career.</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {perks.map(({ icon: Icon, title, text }, index) => <motion.article key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="px-6 lg:border-r lg:border-brand-navy/10 lg:last:border-r-0">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-paper text-brand-navy shadow-sm"><Icon className="size-7" strokeWidth={1.7} /></span>
            <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mx-auto mt-2 max-w-48 text-sm leading-6 text-brand-navy/55">{text}</p>
          </motion.article>)}
        </div>
      </div>
    </section>

    {culture.published !== false && <section className="relative overflow-hidden px-6 pb-24 md:px-8">
      <div className="pointer-events-none absolute -right-28 top-1/2 size-80 -translate-y-1/2 rounded-full border-[38px] border-brand-orange/10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} className="relative">
          <div className="aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-brand-orange/15">
            {culture.content.image && <img src={culture.content.image} alt={culture.content.imageAlt} loading="lazy" className="size-full object-cover" />}
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-brand-orange px-5 py-4 shadow-xl sm:-right-6"><p className="font-display text-xl font-semibold">Dream. Develop. Deliver.</p></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
          <SectionEyebrow left>Our culture</SectionEyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">A Place to <em className="text-brand-orange">Belong</em></h2>
          <p className="mt-5 max-w-xl font-serif text-lg leading-8 text-brand-navy/65">We’re a team of creators, problem-solvers and dreamers, working together to build impactful digital solutions. Here, ideas grow, people thrive, and every contribution makes a difference.</p>
          <Link href="/about" className="mt-8 inline-flex items-center gap-3 rounded-full border border-brand-orange px-6 py-3 text-sm font-bold transition hover:bg-brand-orange">Know More About Us <ArrowRight className="size-4" /></Link>
        </motion.div>
      </div>
    </section>}

    {opportunities.published !== false && <section id="opportunities" className="scroll-mt-24 px-4 pb-24 sm:px-6 md:px-8">
      <div className="relative mx-auto grid max-w-[1380px] overflow-hidden rounded-[2rem] bg-brand-navy px-6 py-10 text-brand-cream shadow-2xl shadow-brand-navy/15 md:px-12 md:py-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
        <DotField dark className="left-4 top-8 opacity-40" />
        <div className="relative flex flex-col items-start justify-center lg:border-r lg:border-brand-orange/45 lg:pr-12">
          <SectionEyebrow left>Open positions</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">Find Your<br />Perfect Fit</h2>
          <p className="mt-5 max-w-xs font-serif text-lg leading-8 text-brand-cream/60">Explore our current openings and be a part of our journey.</p>
          <button type="button" onClick={() => openApplication()} className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">Apply Now <ArrowRight className="size-4" /></button>
        </div>
        <div className="relative mt-10 space-y-3 lg:mt-0">
          {jobs.map((job) => {
            const open = openJob === job.id;
            return <article key={job.id} className={`overflow-hidden rounded-2xl border transition ${open ? "border-brand-orange/35 bg-brand-cream/10" : "border-brand-cream/5 bg-brand-cream/[0.055]"}`}>
              <button type="button" onClick={() => setOpenJob(open ? null : job.id)} aria-expanded={open} className="group flex w-full items-center gap-4 p-4 text-left sm:p-5">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${open ? "bg-brand-orange text-brand-navy" : "bg-brand-orange/10 text-brand-orange"}`}><BriefcaseBusiness className="size-5" /></span>
                <span className="min-w-0 flex-1"><span className="block truncate font-display text-lg font-semibold sm:text-xl">{job.title}</span><span className="mt-1 flex flex-wrap gap-x-2 text-xs text-brand-cream/50"><span>{job.experience || "Experience flexible"}</span><span aria-hidden="true">|</span><span>{job.location || job.employment_type}</span></span></span>
                <span className={`grid size-9 shrink-0 place-items-center rounded-full border transition ${open ? "border-brand-orange bg-brand-orange text-brand-navy" : "border-brand-orange/25 bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-navy"}`}>{open ? <Minus className="size-4" /> : <ArrowRight className="size-4" />}</span>
              </button>
              <AnimatePresence initial={false}>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="border-t border-brand-cream/10 px-5 pb-6 pt-5 sm:px-6">
                <p className="max-w-2xl text-sm leading-7 text-brand-cream/65">{job.summary}</p>
                <div className="mt-5 grid gap-5 md:grid-cols-2">{[["What you’ll do", job.responsibilities], ["What you bring", job.requirements]].map(([title, list]) => Array.isArray(list) && list.length > 0 && <div key={title}><h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-orange">{title}</h3><ul className="mt-3 space-y-2">{list.map((line, index) => <li key={index} className="flex gap-2 text-xs leading-5 text-brand-cream/60"><Check className="mt-0.5 size-3.5 shrink-0 text-brand-orange" />{String(line)}</li>)}</ul></div>)}</div>
                <div className="mt-6 flex flex-wrap items-center gap-5"><button type="button" onClick={() => openApplication(job.title)} className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-xs font-bold text-brand-navy">Apply for this role <ArrowUpRight className="size-4" /></button><span className="inline-flex items-center gap-2 text-xs text-brand-cream/45"><Clock3 className="size-3.5" />{job.employment_type}</span></div>
              </div></motion.div>}</AnimatePresence>
            </article>;
          })}
          {!jobs.length && <div className="rounded-2xl border border-brand-cream/10 p-8 text-center"><p className="font-display text-2xl">No open roles right now.</p><p className="mt-2 text-sm text-brand-cream/55">{opportunities.content.emptyText}</p><button type="button" onClick={() => openApplication("General application")} className="mt-5 text-sm font-bold text-brand-orange">Introduce yourself <ArrowRight className="ml-1 inline size-4" /></button></div>}
        </div>
      </div>
    </section>}

    <section className="px-6 pb-24 pt-2 md:px-8">
      <div className="mx-auto max-w-6xl text-center"><SectionEyebrow>Our hiring process</SectionEyebrow><h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">Simple. Transparent. Fair.</h2>
        <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"><div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-navy/15 lg:block" aria-hidden="true" />{hiringSteps.map(({ icon: Icon, title, text }, index) => <li key={title} className="relative"><div className="relative mx-auto w-max"><span className="relative z-10 grid size-14 place-items-center rounded-full bg-brand-navy text-brand-cream ring-8 ring-brand-cream"><Icon className="size-6" /></span><span className="absolute -left-3 top-3 z-20 grid size-5 place-items-center rounded-full bg-brand-orange text-[10px] font-bold">{index + 1}</span></div><h3 className="mt-4 font-display text-xl font-semibold">{title}</h3><p className="mt-1 text-sm text-brand-navy/55">{text}</p></li>)}</ol>
      </div>
    </section>

    <section className="px-4 pb-8 sm:px-6 md:px-8 md:pb-12">
      <div className="relative mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-brand-navy px-7 py-10 text-brand-cream md:flex-row md:items-center md:px-14 md:py-12">
        <div className="absolute -bottom-20 -left-16 size-52 rounded-full border-[28px] border-brand-orange/20" aria-hidden="true" /><Send className="absolute -right-4 -top-8 size-44 -rotate-12 text-brand-orange/15" strokeWidth={1} aria-hidden="true" />
        <div className="relative"><SectionEyebrow left>Your next chapter starts here</SectionEyebrow><h2 className="mt-4 font-display text-3xl font-semibold md:text-5xl">Let’s Build Something Great <em className="text-brand-orange">Together</em></h2><p className="mt-3 font-serif text-lg text-brand-cream/60">Explore opportunities at R&D Software Solutions and grow with us.</p></div>
        <a href="#opportunities" className="relative inline-flex shrink-0 items-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-cream">View Open Positions <ArrowRight className="size-4" /></a>
      </div>
    </section>

    <AnimatePresence>{applicationOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-navy/85 p-3 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setApplicationOpen(false); }}>
      <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} role="dialog" aria-modal="true" aria-labelledby="application-title" className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] bg-brand-cream p-6 text-brand-navy shadow-2xl md:p-10">
        <button type="button" autoFocus onClick={() => setApplicationOpen(false)} aria-label="Close application" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-brand-navy/15 bg-paper transition hover:bg-brand-orange"><X className="size-5" /></button>
        {submitted ? <div role="status" className="px-2 py-10 text-center md:px-10"><span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-orange"><CheckCircle2 className="size-8" /></span><h2 id="application-title" className="mt-7 font-display text-4xl font-semibold">{application.content.successTitle}</h2><p className="mx-auto mt-4 max-w-md font-serif text-lg leading-8 text-brand-navy/60">{application.content.successText}</p><button type="button" onClick={() => setApplicationOpen(false)} className="mt-8 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-bold text-brand-cream">Back to careers</button></div>
        : <><div className="pr-10"><SectionEyebrow>{application.content.eyebrow}</SectionEyebrow><h2 id="application-title" className="mt-3 font-display text-3xl font-semibold md:text-4xl">{application.content.title}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-brand-navy/55">{application.content.description}</p></div>
          <form onSubmit={handleSubmit} className="mt-8 space-y-8">
            <Fieldset n="01" title="First, the essentials"><Input name="fullName" label="Full name" value={form.fullName} onChange={update} autoComplete="name" required /><Input name="email" label="Email address" type="email" value={form.email} onChange={update} autoComplete="email" required /><Input name="contact" label="Contact number" type="tel" value={form.contact} onChange={update} autoComplete="tel" required /><Input name="location" label="Current location" value={form.location} onChange={update} /></Fieldset>
            <Fieldset n="02" title="Your experience"><label className="block"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">Interested role</span><select name="position" value={form.position} onChange={(event) => update("position", event.target.value)} className={inputClass} required><option value="">Select role</option>{roleNames.map((role, index) => <option key={index} value={role}>{role}</option>)}<option value="General application">General application</option></select></label><Select name="experience" label="Experience" options={["Fresher", "1 Year", "2 Years", "3 Years", "4+ Years"]} value={form.experience} onChange={update} /><Input name="company" label="Current company" value={form.company} onChange={update} /><Select name="notice" label="Notice period" options={["Immediate", "1 week", "15 days", "30 days", "60 days", "90 days"]} value={form.notice} onChange={update} /><Input name="currentCTC" label="Current CTC" value={form.currentCTC} onChange={update} /><Input name="expectedCTC" label="Expected CTC" value={form.expectedCTC} onChange={update} /></Fieldset>
            <Fieldset n="03" title="Show us what you do"><Input name="resumeURL" label="Résumé link" type="url" placeholder="https://" value={form.resumeURL} onChange={update} required /><Input name="portfolioURL" label="Portfolio link (optional)" type="url" placeholder="https://" value={form.portfolioURL} onChange={update} /><div className="sm:col-span-2"><Input name="linkedin" label="LinkedIn profile (optional)" type="url" placeholder="https://" value={form.linkedin} onChange={update} /></div><label className="block sm:col-span-2"><span className="mb-2 block text-xs font-semibold text-brand-navy/65">Tell us about yourself</span><textarea name="whyJoin" value={form.whyJoin} onChange={(event) => update("whyJoin", event.target.value)} rows={4} className={`${inputClass} h-auto py-3`} /></label></Fieldset>
            {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-navy/15 pt-6"><p className="max-w-xs text-xs leading-6 text-brand-navy/45">{application.content.note}</p><button type="submit" disabled={loading} className="inline-flex items-center gap-3 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-bold text-brand-navy transition hover:bg-brand-navy hover:text-brand-cream disabled:opacity-60">{loading ? "Sending…" : application.content.submitLabel}{loading ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowUpRight className="size-4" />}</button></div>
          </form></>}
      </motion.div>
    </motion.div>}</AnimatePresence>
  </main>;
}

function SectionEyebrow({ children, left = false }) {
  return <p className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-orange ${left ? "justify-start" : "justify-center"}`}><span className="h-0.5 w-7 bg-brand-orange" />{children}</p>;
}
function DotField({ className = "", dark = false }) {
  return <svg width="110" height="110" viewBox="0 0 110 110" className={`pointer-events-none absolute ${className}`} aria-hidden="true"><defs><pattern id={dark ? "career-dots-dark" : "career-dots"} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill={dark ? "var(--color-brand-cream)" : "var(--color-brand-navy)"} opacity=".2" /></pattern></defs><rect width="110" height="110" fill={`url(#${dark ? "career-dots-dark" : "career-dots"})`} /></svg>;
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
