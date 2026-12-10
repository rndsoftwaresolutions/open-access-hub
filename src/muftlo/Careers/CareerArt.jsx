import { ArrowDownRight, Sparkles } from "lucide-react";

export function CareerPortrait({ image, alt }) {
  return <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
    <svg viewBox="0 0 520 580" className="absolute -inset-8 size-[calc(100%+4rem)] text-brand-cream/15" fill="none" aria-hidden="true"><path d="M58 507C4 383 58 98 259 49c192-47 284 175 199 341-75 147-331 226-400 117Z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 9" /><path d="M403 50c31 13 48 32 58 62M423 32l-19 18 22 9" stroke="var(--color-brand-orange)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <div className="absolute -left-4 top-16 size-28 rounded-full bg-brand-orange sm:-left-10 sm:size-36" aria-hidden="true" />
    <div className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border border-brand-cream/15 bg-brand-cream/5">
      {image ? <img src={image} alt={alt || "Life at R&D Software Solutions"} className="size-full object-cover" /> : <div className="grid size-full place-items-center"><Sparkles className="size-16 text-brand-orange" /></div>}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent" />
      <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-brand-cream"><p className="max-w-44 font-display text-2xl leading-tight">Different minds.<br /><em className="text-brand-orange">One direction.</em></p><ArrowDownRight className="size-8 text-brand-orange" /></div>
    </div>
    <div className="absolute -bottom-5 left-0 rotate-[-5deg] rounded-2xl border border-brand-navy/10 bg-brand-cream px-5 py-4 text-brand-navy shadow-2xl sm:-left-6"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-brand-orange font-display text-lg font-bold">R&D</span><div><p className="text-[10px] font-bold uppercase tracking-[0.15em]">Come as you are</p><p className="mt-0.5 text-xs text-brand-navy/55">Grow into what’s next.</p></div></div></div>
    <svg viewBox="0 0 90 60" className="absolute -right-2 top-2 w-20 text-brand-orange" fill="none" aria-hidden="true"><path d="M6 45c15-31 43-40 73-28M65 5l16 12-13 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>;
}

export function CultureSketch() {
  return <svg viewBox="0 0 180 150" className="w-36 text-brand-navy" fill="none" aria-hidden="true">
    <circle cx="88" cy="70" r="48" stroke="currentColor" strokeWidth="2" strokeDasharray="3 7" />
    <circle cx="88" cy="70" r="27" fill="var(--color-brand-orange)" />
    <path d="M88 33V9M88 131v-24M51 70H24M152 70h-27M53 34 35 16M141 124l-18-18M53 106l-18 18M141 16l-18 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="m78 70 8 8 15-19" stroke="var(--color-brand-navy)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}
