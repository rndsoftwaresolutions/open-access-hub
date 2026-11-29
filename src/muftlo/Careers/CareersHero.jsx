import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageSection } from "@/muftlo/SiteContent";

export default function CareersHero() {
  const { content } = usePageSection("careers", "header");
  return <section aria-labelledby="careers-title" className="careers-opening relative isolate overflow-hidden bg-brand-navy text-brand-cream">
    <img src={content.image} alt={content.imageAlt} className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div className="careers-image-shade absolute inset-0 -z-10" />
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-12 pt-36 md:px-8 md:pb-16">
      <p className="mb-5 text-xs font-semibold uppercase text-brand-orange">{content.eyebrow}</p>
      <h1 id="careers-title" className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">{content.titleLineOne}<br /><span className="font-display italic text-brand-orange">{content.titleAccent}</span><span className="text-brand-orange">.</span></h1>
      <p className="mt-6 max-w-lg text-sm leading-7 text-brand-cream/80 md:text-base">{content.description}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button asChild size="lg" className="bg-brand-orange text-brand-navy hover:bg-brand-cream"><a href="#opportunities">{content.ctaLabel}<ArrowUpRight /></a></Button>
        <Button asChild size="lg" variant="ghost" className="text-brand-cream hover:bg-brand-cream/10 hover:text-brand-cream"><a href="#why-join">{content.secondaryLabel}<ArrowDown /></a></Button>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-brand-cream/25 pt-5 text-xs text-brand-cream/65"><span>R&D Software Solutions</span><span>Creativity · Technology · Possibility</span></div>
    </div>
  </section>;
}
