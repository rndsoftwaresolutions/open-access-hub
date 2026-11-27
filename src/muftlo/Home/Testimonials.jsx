
import { useEffect, useState } from "react";
import { useSiteContent } from "@/muftlo/SiteContent";

import { testimonials } from "./testimonials-data";
export { testimonials };


export default function Testimonials() {
  const { testimonials: stories } = useSiteContent();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = stories.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [paused, n]);
  const slot = (i) => ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
  return (
    <section className="relative overflow-hidden px-6 py-20 text-white md:px-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 className="mb-14 text-center text-4xl font-bold md:text-5xl">What our <span className="text-brand-orange">clients</span> say</h2>
      <div className="relative mx-auto h-[400px] max-w-6xl">
        {stories.map((t, i) => {
          const o = slot(i);
          const visible = Math.abs(o) <= 1;
          return (
            <button key={t.company} type="button" onClick={() => setActive(i)} aria-hidden={o !== 0} tabIndex={o === 0 ? 0 : -1}
              className="absolute left-1/2 top-10 w-[290px] text-left transition-all duration-700 ease-out md:w-[340px]"
              style={{ transform: `translateX(calc(-50% + ${o * 112}%)) scale(${o === 0 ? 1 : 0.82})`, opacity: visible ? (o === 0 ? 1 : 0.6) : 0, zIndex: o === 0 ? 3 : 1, pointerEvents: visible ? "auto" : "none" }}>
              <div className={`absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] rounded-br-[5rem] bg-brand-orange ${o < 0 ? "-translate-x-3 -translate-y-3" : ""}`} />
              <div className="relative flex min-h-[290px] flex-col items-center rounded-[2.5rem] rounded-br-[5rem] bg-brand-cream px-7 pb-10 pt-14 text-center text-brand-navy shadow-2xl">
                <span className="absolute -top-9 flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-brand-cream bg-brand-navy font-display text-2xl font-bold text-brand-orange">
                  {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
                <h3 className="font-display text-2xl font-semibold">{t.name}</h3>
                <p className="text-xs uppercase tracking-widest text-brand-navy/60">{t.title}, {t.company}</p>
                <span className="mt-2 font-display text-4xl leading-none text-brand-orange">”</span>
                <p className="line-clamp-5 text-sm italic leading-relaxed text-brand-navy/75">{t.quote}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-2" role="group" aria-label="Choose a testimonial">
        {stories.map((t, i) => (
          <button key={t.company} type="button" aria-label={`Show ${t.name}`} aria-pressed={i === active} onClick={() => setActive(i)}
            className={`h-3 rounded-full border-2 border-brand-orange transition-all ${i === active ? "w-8 bg-brand-orange" : "w-3"}`} />
        ))}
      </div>
    </section>
  );
}
