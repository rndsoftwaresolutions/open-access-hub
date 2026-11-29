import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import CareersHero from "@/muftlo/Careers/CareersHero";
import { usePageSection } from "@/muftlo/SiteContent";

const emptyForm = { fullName: "", email: "", contact: "", location: "", position: "", experience: "", company: "", currentCTC: "", expectedCTC: "", notice: "", resumeURL: "", portfolioURL: "", whyJoin: "", linkedin: "" };
const entries = { fullName: "entry.47462513", email: "entry.1320771824", contact: "entry.58604647", location: "entry.345663087", position: "entry.118269734", experience: "entry.1446406695", company: "entry.1075271523", currentCTC: "entry.1284267423", expectedCTC: "entry.1299332172", notice: "entry.197604861", resumeURL: "entry.160627999", portfolioURL: "entry.1595832918", whyJoin: "entry.2030398824", linkedin: "entry.2097985814" };
const inputClass = "h-12 w-full min-w-0 rounded-md border border-brand-cream/25 bg-brand-cream/5 px-4 text-sm text-brand-cream outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20";

export default function CareerPage() {
  const { content: header } = usePageSection("careers", "header");
  const culture = usePageSection("careers", "culture");
  const opportunities = usePageSection("careers", "opportunities");
  const application = usePageSection("careers", "application");
  const roles = header.roles ?? [];
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const positionRef = useRef(null);
  const update = (name, value) => setForm((old) => ({ ...old, [name]: value }));
  function chooseRole(role) {
    update("position", role);
    document.getElementById("apply")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    positionRef.current?.focus({ preventScroll: true });
  }
  async function handleSubmit(event) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const data = new FormData();
      Object.entries(entries).forEach(([key, entry]) => data.append(entry, form[key]));
      await fetch("https://docs.google.com/forms/d/e/1FAIpQLSdc7h_AaOiIarUBJaoitFe4aHuC5Kwb5dUTpBjpbyqP7Kz32Q/formResponse", { method: "POST", mode: "no-cors", body: data });
      setSubmitted(true);
    } catch { setError("Your application could not be sent. Please try again."); }
    finally { setLoading(false); }
  }
  return <main className="bg-brand-cream text-brand-navy">
    <CareersHero />
    {culture.published !== false && <section id="why-join" className="scroll-mt-24 px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2 md:gap-16"><div><p className="text-xs font-semibold uppercase text-brand-navy/55">{culture.content.eyebrow}</p><h2 className="mt-4 max-w-xl font-display text-3xl leading-tight md:text-4xl">{culture.content.title}</h2></div><p className="max-w-lg self-end text-sm leading-7 text-brand-navy/65">{culture.content.description}</p></div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]"><img src={culture.content.image} alt={culture.content.imageAlt} loading="lazy" className="aspect-[4/3] h-full max-h-[440px] w-full rounded-md object-cover" /><div className="divide-y divide-brand-navy/15">{(culture.content.items ?? []).map((item, index) => <div key={index} className="flex gap-5 py-6 first:pt-0"><span className="pt-1 font-serif text-lg text-brand-navy/45">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-brand-navy/65">{item.description}</p></div></div>)}</div></div>
      </div>
    </section>}
    {opportunities.published !== false && <section id="opportunities" className="scroll-mt-24 border-t border-brand-navy/15 px-6 py-16 md:px-8 md:py-24"><div className="mx-auto max-w-7xl"><div className="mb-10 grid gap-6 md:grid-cols-2"><div><p className="text-xs font-semibold uppercase text-brand-navy/55">{opportunities.content.eyebrow}</p><h2 className="mt-4 font-display text-3xl md:text-4xl">{opportunities.content.title}</h2></div><p className="max-w-md self-end text-sm leading-7 text-brand-navy/65">{opportunities.content.description}</p></div><div className="divide-y divide-brand-navy/15 border-y border-brand-navy/15">{roles.map((role, index) => <div key={`${role}-${index}`} className="flex items-center justify-between gap-5 py-6"><div className="flex min-w-0 items-center gap-5"><span className="hidden text-xs text-brand-navy/45 sm:block">{String(index + 1).padStart(2, "0")}</span><h3 className="break-words text-base font-medium md:text-xl">{role}</h3></div><Button variant="ghost" onClick={() => chooseRole(role)} aria-label={`Apply for ${role}`} className="shrink-0 text-brand-navy hover:bg-brand-orange/15"><span className="hidden sm:inline">{opportunities.content.applyLabel}</span><ArrowUpRight /></Button></div>)}{!roles.length && <p className="py-8 text-sm text-brand-navy/60">{opportunities.content.emptyText}</p>}</div></div></section>}
    {application.published !== false && <section id="apply" className="scroll-mt-24 bg-brand-navy px-6 py-16 text-brand-cream md:px-8 md:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase text-brand-orange">{application.content.eyebrow}</p><h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{application.content.title}</h2><p className="mt-5 max-w-sm text-sm leading-7 text-brand-cream/65">{application.content.description}</p><div className="mt-12 border-t border-brand-cream/20 pt-7"><h3 className="max-w-xs text-lg font-medium">{application.content.processTitle}</h3><ol className="mt-6 space-y-5">{(application.content.steps ?? []).map((step, index) => <li key={index} className="flex gap-4 text-sm leading-6 text-brand-cream/65"><span className="text-brand-orange">{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol></div></div>
      {submitted ? <div role="status" className="self-start border-y border-brand-cream/20 py-12"><CheckCircle2 className="size-10 text-brand-orange" /><h3 className="mt-5 font-display text-3xl">{application.content.successTitle}</h3><p className="mt-4 text-sm leading-7 text-brand-cream/65">{application.content.successText}</p><Button variant="ghost" className="mt-6 text-brand-orange hover:bg-brand-cream/10 hover:text-brand-cream" onClick={() => { setSubmitted(false); setForm(emptyForm); }}>Back to application<ArrowRight /></Button></div> : <form onSubmit={handleSubmit} className="space-y-8"><fieldset><legend className="mb-5 flex w-full gap-3 border-b border-brand-cream/20 pb-4 text-sm font-semibold"><span className="text-brand-orange">01</span>About you</legend><div className="grid gap-5 sm:grid-cols-2"><Input name="fullName" label="Full name" value={form.fullName} onChange={update} autoComplete="name" required /><Input name="email" label="Email address" type="email" value={form.email} onChange={update} autoComplete="email" required /><Input name="contact" label="Contact number" type="tel" value={form.contact} onChange={update} autoComplete="tel" required /><Input name="location" label="Current location" value={form.location} onChange={update} /></div></fieldset>
      <fieldset><legend className="mb-5 flex w-full gap-3 border-b border-brand-cream/20 pb-4 text-sm font-semibold"><span className="text-brand-orange">02</span>Your experience</legend><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs text-brand-cream/75">Interested role</span><select ref={positionRef} name="position" value={form.position} onChange={(event) => update("position", event.target.value)} className={inputClass} required><option value="">Select role</option>{roles.map((role, index) => <option key={index} value={role}>{role}</option>)}</select></label><Select name="experience" label="Experience" options={["Fresher", "1 Year", "2 Years", "3 Years", "4+ Years"]} value={form.experience} onChange={update} /><Input name="company" label="Current company" value={form.company} onChange={update} /><Select name="notice" label="Notice period" options={["Immediate", "1 week", "15 days", "30 days", "60 days", "90 days"]} value={form.notice} onChange={update} /><Input name="currentCTC" label="Current CTC" value={form.currentCTC} onChange={update} /><Input name="expectedCTC" label="Expected CTC" value={form.expectedCTC} onChange={update} /></div></fieldset>
      <fieldset><legend className="mb-5 flex w-full gap-3 border-b border-brand-cream/20 pb-4 text-sm font-semibold"><span className="text-brand-orange">03</span>Your work</legend><div className="grid gap-5 sm:grid-cols-2"><Input name="resumeURL" label="Résumé link" type="url" value={form.resumeURL} onChange={update} required /><Input name="portfolioURL" label="Portfolio link (optional)" type="url" value={form.portfolioURL} onChange={update} /><div className="sm:col-span-2"><Input name="linkedin" label="LinkedIn profile (optional)" type="url" value={form.linkedin} onChange={update} /></div><label className="block sm:col-span-2"><span className="mb-2 block text-xs text-brand-cream/75">Tell us about yourself</span><textarea name="whyJoin" value={form.whyJoin} onChange={(event) => update("whyJoin", event.target.value)} rows={4} className={`${inputClass} h-auto py-3`} /></label></div></fieldset>
      {error && <p role="alert" className="text-sm text-brand-orange">{error}</p>}<div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-cream/20 pt-6"><p className="max-w-xs text-xs leading-6 text-brand-cream/50">{application.content.note}</p><Button type="submit" size="lg" disabled={loading} className="bg-brand-orange text-brand-navy hover:bg-brand-cream">{loading ? "Sending…" : application.content.submitLabel}{loading ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}</Button></div></form>}
    </div></section>}
  </main>;
}
function Input({ name, label, value, onChange, type = "text", ...props }) {
  return <label className="block"><span className="mb-2 block text-xs text-brand-cream/75">{label}</span><input name={name} type={type} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass} {...props} /></label>;
}
function Select({ name, label, options, value, onChange }) {
  return <label className="block"><span className="mb-2 block text-xs text-brand-cream/75">{label}</span><select name={name} value={value} onChange={(event) => onChange(name, event.target.value)} className={inputClass}><option value="">Select {label.toLowerCase()}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}
