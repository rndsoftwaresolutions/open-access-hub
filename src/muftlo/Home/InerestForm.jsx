import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, LoaderCircle, X } from "lucide-react";
import { submitInquiry } from "@/lib/responses.functions";
import { allServices } from "@/muftlo/services-list";

const empty = { full_name: "", company: "", phone: "", email: "", subject: "", message: "" };
const field = "h-12 w-full rounded-xl border border-brand-cream/15 bg-brand-cream/5 px-4 text-sm text-brand-cream outline-none transition focus:border-brand-orange";

export default function ContactModal() {
  const send = useServerFn(submitInquiry);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }));

  async function onSubmit(event) {
    event.preventDefault();
    setState("sending"); setError("");
    try {
      const { company, ...rest } = form;
      const result = await send({ data: { kind: "interest", ...rest, details: { company } } });
      if (!result.ok) { setError(result.error); setState("idle"); return; }
      setState("sent"); setForm(empty);
    } catch { setError("Please check your details and try again."); setState("idle"); }
  }

  return (
    <>
      <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onClick={() => { setOpen(true); setState("idle"); }} className="fixed bottom-6 right-4 z-40 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-brand-navy shadow-xl transition hover:bg-brand-cream">
        Interested
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/70 p-4 backdrop-blur-md" onClick={() => setOpen(false)}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="interest-title" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-brand-cream/10 bg-brand-navy p-6 text-brand-cream shadow-2xl md:p-9" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 text-brand-cream/50 hover:text-brand-cream"><X /></button>
              {state === "sent" ? (
                <div role="status" className="py-10 text-center"><CheckCircle2 className="mx-auto size-12 text-brand-orange" /><h2 className="mt-4 font-display text-3xl">Thank you!</h2><p className="mt-2 text-sm text-brand-cream/65">Our team will reach out to you shortly.</p></div>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">Let’s talk</p>
                  <h2 id="interest-title" className="mt-2 font-display text-3xl">Tell us what you need</h2>
                  <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="block"><span className="mb-1.5 block text-xs text-brand-cream/70">Full name *</span><input required value={form.full_name} onChange={set("full_name")} className={field} autoComplete="name" /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-brand-cream/70">Company</span><input value={form.company} onChange={set("company")} className={field} /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-brand-cream/70">Phone *</span><input required type="tel" value={form.phone} onChange={set("phone")} className={field} autoComplete="tel" /></label>
                    <label className="block"><span className="mb-1.5 block text-xs text-brand-cream/70">Email *</span><input required type="email" value={form.email} onChange={set("email")} className={field} autoComplete="email" /></label>
                    <label className="block sm:col-span-2"><span className="mb-1.5 block text-xs text-brand-cream/70">Interested in</span><select value={form.subject} onChange={set("subject")} className={field}><option value="">Select a service</option>{allServices.map((s) => <option key={s}>{s}</option>)}</select></label>
                    <label className="block sm:col-span-2"><span className="mb-1.5 block text-xs text-brand-cream/70">Message</span><textarea rows={3} value={form.message} onChange={set("message")} className={`${field} h-auto py-3`} /></label>
                    {error && <p role="alert" className="text-sm text-brand-orange sm:col-span-2">{error}</p>}
                    <button disabled={state === "sending"} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-orange font-semibold text-brand-navy transition hover:bg-brand-cream disabled:opacity-60 sm:col-span-2">{state === "sending" && <LoaderCircle className="size-4 animate-spin" />}Send request</button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
