import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Files, Newspaper, Package, MessageSquareQuote, Images, UserRound, ExternalLink, LogOut, Menu, X, ChevronRight, Inbox, Briefcase } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminDataProvider, useAdminData } from "./AdminData";
import rdLogo from "@/assets/rd-logo-transparent.png.asset.json";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, to: "/admin" },
  { id: "responses", label: "Responses", icon: Inbox },
  { id: "jobs", label: "Job posts", icon: Briefcase },
  { id: "pages", label: "Pages", icon: Files },
  { id: "blog", label: "Blog stories", icon: Newspaper },
  { id: "products", label: "Products", icon: Package },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "media", label: "Media library", icon: Images },
  { id: "profile", label: "My profile", icon: UserRound },
];

function AdminShell() {
  const { profile } = useAdminData();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const current = navigation.find((item) => item.id === location.pathname.split("/")[2]) ?? navigation[0];

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  const nav = <nav className="mt-8 space-y-1">
    {navigation.map((item) => {
      const Icon = item.icon;
      const active = current.id === item.id;
      const props = { onClick: () => setOpen(false), className: `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${active ? "bg-brand-orange text-brand-navy" : "text-brand-cream/60 hover:bg-brand-cream/5 hover:text-brand-cream"}` };
      return item.to ? <Link key={item.id} to="/admin" {...props}><Icon className="h-4 w-4" />{item.label}</Link> : <Link key={item.id} to="/admin/$section" params={{ section: item.id }} {...props}><Icon className="h-4 w-4" />{item.label}{active && <ChevronRight className="ml-auto h-4 w-4" />}</Link>;
    })}
  </nav>;

  return <div className="min-h-screen bg-brand-cream text-brand-navy lg:grid lg:grid-cols-[260px_1fr]">
    {open && <button aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-brand-navy/50 lg:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-50 w-[280px] flex-col bg-brand-navy p-6 text-brand-cream transition-transform lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-auto lg:translate-x-0 ${open ? "flex translate-x-0" : "hidden -translate-x-full"}`}>
      <div className="flex items-center justify-between">
        <Link to="/admin" className="flex items-center gap-3"><img src={rdLogo.url} alt="" className="h-9 w-9 object-contain" /><div><p className="font-display text-lg font-semibold">R&D Studio</p><p className="text-[10px] uppercase tracking-[0.2em] text-brand-orange">Content admin</p></div></Link>
        <button onClick={() => setOpen(false)} className="lg:hidden" aria-label="Close menu"><X /></button>
      </div>
      {nav}
      <div className="mt-auto pt-8">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-brand-cream/10 px-4 py-3 text-sm text-brand-cream/65 hover:text-brand-orange"><ExternalLink className="h-4 w-4" />View live website</a>
        <div className="mt-5 flex items-center gap-3 border-t border-brand-cream/10 pt-5"><span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-brand-cream/10 font-display text-sm text-brand-orange">{profile?.display_name?.slice(0, 1) ?? "A"}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{profile?.display_name || "Administrator"}</p><p className="text-xs text-brand-cream/40">Administrator</p></div><button onClick={signOut} title="Sign out" aria-label="Sign out" className="text-brand-cream/45 hover:text-brand-orange"><LogOut className="h-4 w-4" /></button></div>
      </div>
    </aside>
    <main className="min-w-0">
      <header className="sticky top-0 z-30 flex h-[76px] items-center gap-4 border-b border-brand-navy/10 bg-brand-cream/95 px-5 backdrop-blur md:px-10">
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button>
        <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-orange">Website manager</p><h1 className="font-display text-2xl font-semibold">{current.label}</h1></div>
        <div className="ml-auto hidden items-center gap-2 rounded-full border border-brand-navy/10 px-3 py-1.5 text-xs text-brand-navy/55 md:flex"><span className="h-2 w-2 rounded-full bg-brand-orange" />Changes go live when saved</div>
      </header>
      <div className="p-5 md:p-10"><Outlet /></div>
    </main>
  </div>;
}

export default function AdminLayout() {
  return <AdminDataProvider><AdminShell /></AdminDataProvider>;
}
