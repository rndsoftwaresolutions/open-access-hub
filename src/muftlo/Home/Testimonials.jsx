
import { useEffect, useState } from "react";

export const testimonials = [
  {
    quote:
      "We partnered with R&D Software Solutions for a complete 360° marketing solution, and they delivered exactly what we needed. Their dedication and results-driven work have been outstanding.",
    name: "Arun Sharma",
    title: "CEO & Founder",
    company: "SEARCH ABODE",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "R&D Software Solutions truly elevated our brand presence. Their video production team delivered high-quality and creative marketing content that perfectly showcased our luxury properties. A reliable and professional partner we highly recommend.",
    name: "Sushil Soni",
    title: "CEO & Founder",
    company: "KEYS90",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Working with R&D Software Solutions has transformed our marketing efforts. Their all-in-one solutions and innovative approach in real estate promotions have delivered excellent results for Reliant Housing.",
    name: "Rakesh Mahal",
    title: "Director",
    company: "RELIANT HOUSING",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "We are impressed with R&D Software Solutions’s innovation and dedication. From complete 360 product visuals to engaging marketing podcasts, they handled everything flawlessly. Great team to work with!",
    name: "Satyendra Parnami",
    title: "Director",
    company: "SONDARYAM",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Working with R&D Software Solutions boosted our digital presence and lead quality. Their all-round marketing support helped us achieve outstanding results. Highly recommended!",
    name: "Vikram Choudhary",
    title: "Owner",
    company: "PARTH SARTHI",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Outstanding service by R&D Software Solutions! They handled everything from elevations to full marketing strategy, helping Force Lifts stand out in the market. Highly recommended!",
    name: "Neeraj Sharma",
    title: "Director",
    company: "FORCE LIFTS",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Thanks to R&D Software Solutions, Pastelli’s online presence and sales have grown tremendously. Their end-to-end support in marketing and web management is truly exceptional.",
    name: "Arohi Mehta",
    title: "Owner",
    company: "PASTELLI",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "We trust R&D Software Solutions for complete marketing support. Their 360° approach helped Miracle Enclave connect with more buyers and grow faster.",
    name: "Vikram Mitruka",
    title: "Owner",
    company: "MIRACLE ENCLAVE",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "We are extremely happy with R&D Software Solutions’s complete branding and marketing support. They built Swargun ENT Clinic’s presence from zero and delivered outstanding results!",
    name: "Palak Dewan",
    title: "Owner",
    company: "SWARGUN ENT CLINIC",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Working with R&D Software Solutions transformed Crude Fit’s brand presence. Their marketing strategies and execution across all platforms were top-notch. Truly a one-stop solution!",
    name: "Rahul Maghrani",
    title: "Co-Founder",
    company: "CRUDE FIT",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "We are extremely satisfied with R&D Software Solutions’s marketing expertise. From branding to digital execution, they handled everything professionally and delivered exceptional outcomes.",
    name: "Prem Kumar Mitra",
    title: "Director",
    company: "TRIMAX",
    companyLogo: "",
    avatar: "",
  },
  {
    quote:
      "Working with R&D Software Solutions has been a fantastic experience. They handled our branding, promotions, and complete marketing with full dedication and creativity. Their contribution truly helped Dot Square reach the right audience.",
    name: "Ashish Mantri",
    title: "Vice President",
    company: "DOT SQUARE",
    companyLogo: "",
    avatar: "",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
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
        {testimonials.map((t, i) => {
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
        {testimonials.map((t, i) => (
          <button key={t.company} type="button" aria-label={`Show ${t.name}`} aria-pressed={i === active} onClick={() => setActive(i)}
            className={`h-3 rounded-full border-2 border-brand-orange transition-all ${i === active ? "w-8 bg-brand-orange" : "w-3"}`} />
        ))}
      </div>
    </section>
  );
}
