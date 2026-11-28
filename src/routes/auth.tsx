import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import rdLogo from "@/assets/rd-logo-transparent.png.asset.json";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({ redirect: typeof search["redirect"] === "string" ? search["redirect"] : undefined }),
  head: () => ({ meta: [
    { title: "Administrator Sign In | R&D Software Solutions" },
    { name: "description", content: "Secure sign in to the R&D Software Solutions content dashboard." },
    { property: "og:title", content: "Administrator Sign In | R&D Software Solutions" },
    { property: "og:description", content: "Secure sign in to the R&D Software Solutions content dashboard." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: AuthPage,
});

function GoogleIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const destination = search.redirect?.startsWith("/") && !search.redirect.startsWith("//") ? search.redirect : "/admin";

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (!data.session) return;
      const stored = sessionStorage.getItem("admin-return-to");
      const target = stored?.startsWith("/") && !stored.startsWith("//") ? stored : destination;
      sessionStorage.removeItem("admin-return-to");
      void navigate({ to: target, replace: true });
    });
  }, [destination, navigate]);

  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    if (forgot) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
      setMessage(error ? error.message : "Check your email for a secure password-reset link.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message); else await navigate({ to: destination, replace: true });
    }
    setBusy(false);
  }

  async function social(provider: "google" | "lovable") {
    setBusy(true); setMessage("");
    sessionStorage.setItem("admin-return-to", destination);
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) { setMessage(result.error.message); setBusy(false); return; }
    if (!result.redirected) await navigate({ to: destination, replace: true });
  }

  return <main className="relative min-h-screen overflow-hidden bg-brand-navy px-6 py-10 text-brand-cream">
    <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-orange/15 blur-3xl" />
    <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden lg:block">
        <img src={rdLogo.url} alt="R&D Software Solutions" className="mb-10 h-16 w-auto" />
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand-orange"><ShieldCheck className="h-4 w-4" /> Private content studio</p>
        <h1 className="max-w-xl font-display text-6xl font-semibold leading-[1.05]">Your website,<br /><em className="text-brand-orange">in your hands.</em></h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-brand-cream/60">Shape every story, product, page and picture from one calm, secure workspace.</p>
      </section>
      <section className="rounded-[2rem] border border-brand-cream/10 bg-brand-cream p-7 text-brand-navy shadow-2xl md:p-10">
        <img src={rdLogo.url} alt="" className="mb-8 h-10 w-auto lg:hidden" />
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">R&D Admin</p>
        <h2 className="mt-3 font-display text-3xl font-semibold">{forgot ? "Reset your password" : "Welcome back"}</h2>
        <p className="mt-2 text-sm leading-6 text-brand-navy/55">{forgot ? "Enter your account email and we’ll send a reset link." : "Sign in with your approved administrator account."}</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-xs font-semibold uppercase tracking-wider">Email address<div className="mt-2 flex items-center gap-3 rounded-xl border border-brand-navy/15 bg-card px-4 focus-within:border-brand-orange"><Mail className="h-4 w-4 text-brand-navy/40" /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="h-12 w-full bg-transparent text-sm normal-case tracking-normal outline-none" /></div></label>
          {!forgot && <label className="block text-xs font-semibold uppercase tracking-wider">Password<div className="mt-2 flex items-center gap-3 rounded-xl border border-brand-navy/15 bg-card px-4 focus-within:border-brand-orange"><KeyRound className="h-4 w-4 text-brand-navy/40" /><input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="h-12 w-full bg-transparent text-sm normal-case tracking-normal outline-none" /></div></label>}
          {message && <p role="status" className="rounded-xl bg-brand-orange/10 p-3 text-sm leading-6 text-brand-navy">{message}</p>}
          <button disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-navy text-sm font-semibold text-brand-cream transition hover:bg-brand-orange disabled:opacity-50">{busy ? "Please wait…" : forgot ? "Send reset link" : "Sign in securely"}<ArrowRight className="h-4 w-4" /></button>
        </form>
        {!forgot && <>
          <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-widest text-brand-navy/40"><span className="h-px flex-1 bg-brand-navy/10" />or continue with<span className="h-px flex-1 bg-brand-navy/10" /></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" disabled={busy} onClick={() => social("google")} className="flex h-12 items-center justify-center gap-2.5 rounded-xl border border-brand-navy/20 bg-card px-3 text-sm font-medium text-foreground"><GoogleIcon />Continue with Google</button>
            <button type="button" disabled={busy} onClick={() => social("lovable")} className="flex h-12 items-center justify-center gap-2.5 rounded-xl border border-brand-navy/20 bg-card px-3 text-sm font-medium text-foreground"><LovableMark />Continue with Lovable</button>
          </div>
        </>}
        <button type="button" onClick={() => { setForgot(!forgot); setMessage(""); }} className="mt-6 w-full text-center text-xs font-medium text-brand-navy/55 underline underline-offset-4">{forgot ? "Back to sign in" : "Forgot your password?"}</button>
      </section>
    </div>
  </main>;
}
