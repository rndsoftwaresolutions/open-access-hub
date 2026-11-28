import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset Password | R&D Software Solutions" }, { name: "description", content: "Choose a new administrator password." },
    { property: "og:title", content: "Reset Password | R&D Software Solutions" }, { property: "og:description", content: "Choose a new administrator password." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { setReady(window.location.hash.includes("type=recovery")); }, []);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { setMessage(error.message); setBusy(false); return; }
    await navigate({ to: "/admin", replace: true });
  }
  return <main className="flex min-h-screen items-center justify-center bg-brand-navy px-6 text-brand-navy"><form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-brand-cream p-8 shadow-2xl"><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">Account recovery</p><h1 className="mt-3 font-display text-3xl">Choose a new password</h1>{ready ? <><label className="mt-8 block text-xs font-semibold uppercase tracking-wider">New password<input className="mt-2 h-12 w-full rounded-xl border border-brand-navy/15 bg-card px-4 text-sm outline-none focus:border-brand-orange" required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>{message && <p className="mt-4 text-sm text-destructive">{message}</p>}<button disabled={busy} className="mt-6 h-12 w-full rounded-xl bg-brand-navy text-sm font-semibold text-brand-cream disabled:opacity-50">{busy ? "Saving…" : "Save password and continue"}</button></> : <p className="mt-6 text-sm leading-6 text-brand-navy/60">Open this page from the password-reset link in your email.</p>}</form></main>;
}
