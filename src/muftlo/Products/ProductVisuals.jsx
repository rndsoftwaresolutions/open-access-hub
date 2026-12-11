import { ArrowUpRight, Check, MessageCircle, MoreHorizontal, Search, Users } from "lucide-react";
import ProductVector from "@/muftlo/Products/ProductVectors";

function WindowBar({ label }) {
  return <div className="flex h-11 items-center justify-between border-b border-brand-navy/10 px-4">
    <div className="flex gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-brand-orange" /><i className="size-2 rounded-full bg-brand-navy/15" /><i className="size-2 rounded-full bg-brand-navy/15" /></div>
    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-navy/40">{label}</span>
    <MoreHorizontal className="size-4 text-brand-navy/35" />
  </div>;
}

function SuiteScreen() {
  return <div className="grid h-full grid-cols-[64px_1fr]">
    <div className="flex flex-col items-center gap-5 bg-brand-navy py-5"><ProductVector kind="suite" className="size-8" /><span className="h-px w-6 bg-brand-cream/15" />{[0, 1, 2, 3].map((i) => <span key={i} className={`h-2 w-6 rounded-full ${i === 0 ? "bg-brand-orange" : "bg-brand-cream/20"}`} />)}</div>
    <div className="p-5 sm:p-7">
      <div className="flex items-start justify-between"><div><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-navy/40">Good morning, Aarav</p><p className="mt-1 font-display text-xl font-semibold sm:text-2xl">Business overview</p></div><span className="rounded-full bg-brand-orange/15 px-3 py-1.5 text-[9px] font-bold text-brand-navy">THIS MONTH</span></div>
      <div className="mt-5 grid grid-cols-3 gap-2.5">{[["Revenue", "₹4.82L"], ["Collected", "₹3.96L"], ["Pending", "₹86K"]].map(([label, value], i) => <div key={label} className={`rounded-xl border p-3 ${i === 0 ? "border-brand-orange/30 bg-brand-orange/10" : "border-brand-navy/8 bg-brand-cream"}`}><p className="text-[8px] uppercase tracking-wider text-brand-navy/45">{label}</p><p className="mt-1.5 font-display text-base font-bold sm:text-xl">{value}</p></div>)}</div>
      <div className="mt-4 grid grid-cols-[1.25fr_.75fr] gap-3">
        <div className="rounded-xl border border-brand-navy/8 bg-paper p-4"><div className="flex justify-between text-[9px] font-semibold"><span>Revenue flow</span><span className="text-brand-navy/35">Last 6 months</span></div><svg viewBox="0 0 220 76" className="mt-3 h-16 w-full" aria-hidden="true"><path d="M2 64C28 58 33 42 56 47S92 57 111 34s30-4 48-15 34 2 59-15" fill="none" stroke="var(--color-brand-orange)" strokeWidth="3" strokeLinecap="round" /><path d="M2 64C28 58 33 42 56 47S92 57 111 34s30-4 48-15 34 2 59-15V76H2Z" fill="var(--color-brand-orange)" opacity=".09" /></svg></div>
        <div className="rounded-xl bg-brand-navy p-4 text-brand-cream"><p className="text-[8px] uppercase tracking-wider text-brand-cream/50">Latest invoice</p><p className="mt-2 font-display text-lg">#1042</p><p className="mt-1 text-[9px] text-brand-cream/55">Brightside Studio</p><div className="mt-4 flex items-center justify-between"><span className="font-display text-base text-brand-orange">₹48,500</span><span className="inline-flex items-center gap-1 rounded-full bg-brand-cream/10 px-2 py-1 text-[8px]"><Check className="size-2.5 text-brand-orange" />Paid</span></div></div>
      </div>
    </div>
  </div>;
}

function HubScreen() {
  const columns = [
    ["PLANNED", ["Spring launch", "Brand story"]],
    ["IN PROGRESS", ["Diwali campaign", "Website social"]],
    ["APPROVED", ["Product reels", "May calendar"]],
  ];
  return <div className="p-5 sm:p-7">
    <div className="flex items-center justify-between"><div><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-navy/40">Brightside Studio</p><p className="mt-1 font-display text-xl font-semibold sm:text-2xl">Campaign workspace</p></div><div className="flex -space-x-2">{["AK", "RS", "+8"].map((x, i) => <span key={x} className={`grid size-7 place-items-center rounded-full border-2 border-brand-cream text-[8px] font-bold ${i === 1 ? "bg-brand-orange" : "bg-brand-navy text-brand-cream"}`}>{x}</span>)}</div></div>
    <div className="mt-5 grid grid-cols-3 gap-2.5">{columns.map(([title, cards], col) => <div key={title} className="rounded-xl bg-brand-navy/[0.035] p-2.5"><p className="mb-2.5 flex items-center gap-1.5 text-[7px] font-bold tracking-[0.12em] text-brand-navy/45"><i className={`size-1.5 rounded-full ${col === 2 ? "bg-brand-orange" : "bg-brand-navy/30"}`} />{title}</p>{cards.map((card, i) => <div key={card} className="mb-2 rounded-lg border border-brand-navy/8 bg-paper p-2.5 shadow-sm"><div className={`mb-2 h-10 rounded-md ${col === 1 && i === 0 ? "bg-brand-orange/25" : "bg-brand-navy/10"}`} /><p className="text-[8px] font-semibold sm:text-[9px]">{card}</p><div className="mt-2 flex items-center justify-between"><span className="text-[7px] text-brand-navy/35">12 May</span><span className="size-3 rounded-full bg-brand-orange/60" /></div></div>)}</div>)}</div>
  </div>;
}

function ChannelScreen() {
  return <div className="grid h-full grid-cols-[92px_1fr]">
    <div className="border-r border-brand-navy/8 bg-brand-navy/[0.035] p-3"><div className="mb-4 flex items-center gap-2"><ProductVector kind="channel" className="size-7" /><span className="text-[8px] font-bold">R&D Team</span></div><p className="mb-2 text-[7px] font-bold uppercase tracking-wider text-brand-navy/35">Channels</p>{["general", "design-team", "marketing", "founders"].map((name, i) => <p key={name} className={`mb-1 rounded-md px-2 py-1.5 text-[8px] ${i === 1 ? "bg-brand-orange/20 font-semibold" : "text-brand-navy/50"}`}># {name}</p>)}</div>
    <div className="flex flex-col p-4 sm:p-6"><div className="flex items-center justify-between border-b border-brand-navy/8 pb-3"><div><p className="text-[10px] font-bold"># design-team</p><p className="mt-0.5 text-[7px] text-brand-navy/40">12 members · 4 online</p></div><div className="flex gap-2 text-brand-navy/35"><Search className="size-3" /><Users className="size-3" /></div></div>
      <div className="flex-1 space-y-4 py-4"><Chat name="Riya" time="10:24" text="The new homepage concepts are ready ✦" /><div className="ml-8 rounded-xl rounded-tl-sm bg-brand-navy p-3 text-brand-cream"><p className="text-[8px] font-semibold text-brand-orange">Aarav · 10:27</p><p className="mt-1 text-[9px] leading-4 text-brand-cream/75">They look fantastic. Sharing with the client now.</p></div><Chat name="Kabir" time="10:31" text="Approved! Moving it to development." orange /></div>
      <div className="flex items-center justify-between rounded-full border border-brand-navy/10 px-4 py-2 text-[8px] text-brand-navy/35">Message #design-team <ArrowUpRight className="size-3 text-brand-orange" /></div>
    </div>
  </div>;
}

function Chat({ name, time, text, orange = false }) {
  return <div className="flex gap-2.5"><span className={`grid size-7 shrink-0 place-items-center rounded-full text-[8px] font-bold ${orange ? "bg-brand-orange" : "bg-brand-navy text-brand-cream"}`}>{name[0]}</span><div><p className="text-[8px] font-semibold">{name} <span className="ml-1 font-normal text-brand-navy/35">{time}</span></p><p className="mt-1 text-[9px] text-brand-navy/65">{text}</p></div></div>;
}

export function ProductScreen({ product, className = "" }) {
  return <div className={`relative ${className}`} role="img" aria-label={`${product.name} product interface illustration`}>
    <div className="absolute -inset-4 rotate-2 rounded-[2rem] border border-current opacity-15" aria-hidden="true" />
    <div className="relative overflow-hidden rounded-[1.5rem] border border-brand-navy/10 bg-brand-cream text-brand-navy shadow-2xl shadow-brand-navy/15">
      <WindowBar label={product.name} />
      <div className="h-[330px] sm:h-[370px]">{product.vector === "hub" ? <HubScreen /> : product.vector === "channel" ? <ChannelScreen /> : <SuiteScreen />}</div>
    </div>
    {product.chip && <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-brand-navy/10 bg-paper px-4 py-3 text-brand-navy shadow-xl sm:-right-7"><span className="grid size-9 place-items-center rounded-xl bg-brand-orange/15"><ProductVector kind={product.vector} className="size-7" /></span><div><p className="text-[9px] text-brand-navy/45">{product.chip.label}</p><p className="mt-0.5 text-xs font-bold">{product.chip.value}</p></div><span className="rounded-full bg-brand-orange/15 px-2 py-1 text-[8px] font-bold text-brand-navy">{product.chip.status}</span></div>}
  </div>;
}

export function ProductPhone({ product, className = "" }) {
  const content = product.vector === "hub" ? {
    greeting: "Good morning, Riya",
    title: "Campaign overview",
    value: "78%",
    caption: "Launch readiness",
    rows: [["Homepage concepts", "Approved"], ["April content", "In review"], ["Client report", "Ready"]],
  } : product.vector === "channel" ? {
    greeting: "R&D team",
    title: "Your day, in sync",
    value: "12",
    caption: "Tasks in motion",
    rows: [["# design-team", "3 new"], ["Daily stand-up", "10:30"], ["Website launch", "On track"]],
  } : {
    greeting: "Good morning, Aarav",
    title: "Business balance",
    value: "₹1,45,970",
    caption: "Collected this month",
    rows: [["Invoice #1042", "Paid"], ["Retainer · May", "₹48,500"], ["Pending payments", "₹18,200"]],
  };
  return <div className={`relative mx-auto aspect-[9/18.5] w-[220px] rounded-[2.25rem] border-[7px] border-brand-navy bg-brand-navy p-1.5 text-brand-navy shadow-[0_28px_70px_-18px_color-mix(in_oklab,var(--color-brand-navy)_65%,transparent)] sm:w-[245px] ${className}`} role="img" aria-label={`${product.name} mobile interface illustration`}>
    <div className="absolute left-1/2 top-3 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-brand-navy" aria-hidden="true" />
    <div className="flex h-full flex-col overflow-hidden rounded-[1.65rem] bg-brand-cream px-4 pb-4 pt-9">
      <div className="flex items-center justify-between"><ProductVector kind={product.vector} className="size-8" /><span className="grid size-7 place-items-center rounded-full bg-brand-orange/15 text-[9px] font-bold">RS</span></div>
      <p className="mt-4 text-[8px] text-brand-navy/45">{content.greeting}</p><p className="mt-1 font-display text-lg font-semibold">{content.title}</p>
      <div className="mt-4 rounded-2xl bg-brand-navy p-4 text-brand-cream"><p className="text-[8px] text-brand-cream/50">{content.caption}</p><p className="mt-1 font-display text-2xl font-semibold text-brand-orange">{content.value}</p><div className="mt-3 flex h-8 items-end gap-1" aria-hidden="true">{[42, 65, 48, 82, 58, 92, 72, 100].map((height, index) => <i key={index} className={`flex-1 rounded-t-sm ${index === 7 ? "bg-brand-orange" : "bg-brand-cream/20"}`} style={{ height: `${height}%` }} />)}</div></div>
      <div className="mt-4 flex items-center justify-between"><p className="text-[9px] font-bold">Recent activity</p><span className="text-[8px] text-brand-orange">View all</span></div>
      <div className="mt-2 space-y-2">{content.rows.map(([label, status], index) => <div key={label} className="flex items-center gap-2.5 rounded-xl border border-brand-navy/8 bg-paper p-2.5"><span className={`grid size-7 shrink-0 place-items-center rounded-full ${index === 0 ? "bg-brand-orange" : "bg-brand-navy/10"}`}>{index === 0 ? <Check className="size-3.5" /> : <span className="size-1.5 rounded-full bg-brand-navy/45" />}</span><span className="min-w-0 flex-1 truncate text-[8px] font-semibold">{label}</span><span className="text-[7px] text-brand-navy/45">{status}</span></div>)}</div>
      <div className="mt-auto flex justify-around border-t border-brand-navy/10 pt-3 text-brand-navy/30" aria-hidden="true"><span className="size-2 rounded-full bg-brand-orange" /><span className="size-2 rounded-full bg-current" /><span className="size-2 rounded-full bg-current" /><span className="size-2 rounded-full bg-current" /></div>
    </div>
  </div>;
}

export function ProductHeroVisual({ products }) {
  const lead = products[0];
  if (!lead) return null;
  return <div className="relative mx-auto w-full max-w-xl pb-8 pt-6 lg:pb-0">
    <svg viewBox="0 0 540 520" className="absolute inset-0 size-full text-brand-cream/10" fill="none" aria-hidden="true"><circle cx="275" cy="250" r="224" stroke="currentColor" strokeDasharray="3 10" /><path d="M50 380C180 260 330 490 510 290" stroke="var(--color-brand-orange)" strokeWidth="2" strokeDasharray="5 8" /></svg>
    <ProductScreen product={lead} className="relative z-10 mx-auto w-[92%] -rotate-2 text-brand-cream" />
    <div className="absolute -left-1 top-0 z-20 rounded-2xl bg-brand-orange px-4 py-3 text-brand-navy shadow-xl sm:-left-5"><p className="text-[9px] font-bold uppercase tracking-[0.15em]">Made for real work</p><p className="mt-1 font-display text-lg font-semibold">Simple by design.</p></div>
    <div className="absolute -right-1 bottom-0 z-20 flex -space-x-3 sm:right-1">{products.slice(0, 3).map((product, i) => <span key={product.slug} className={`grid size-16 place-items-center rounded-2xl border-4 border-brand-navy shadow-lg ${i === 1 ? "bg-brand-orange" : "bg-brand-cream"}`}><ProductVector kind={product.vector} className="size-11" /></span>)}</div>
  </div>;
}
