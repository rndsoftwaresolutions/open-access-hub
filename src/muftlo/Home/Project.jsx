

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageSection } from "@/muftlo/SiteContent";
import { visibleCollectionItems } from "@/muftlo/section-collections";

export default function ProjectsShowcase() {
  const section = usePageSection("home", "projects");
  const { content } = section;
  const featuredProjects = visibleCollectionItems(content.items);
  if (section.published === false || !featuredProjects.length) return null;
  return (
    <section aria-labelledby="projects-heading" className="bg-brand-navy px-5 py-16 text-brand-cream md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-brand-orange">{content.eyebrow}</p>
            <h2 id="projects-heading" className="text-4xl font-semibold md:text-5xl">{content.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-brand-cream/65">{content.description}</p>
        </div>
        <div className="home-project-stack">
          {featuredProjects.map((project, index) => (
            <article key={project.id ?? index} className="home-project-card" style={{ "--stack-index": index, "--stack-inset": `${(featuredProjects.length - index - 1) * 8}px` }}>
              <div className="home-project-copy">
                <p className="mb-4 text-[11px] font-semibold uppercase text-brand-orange">0{index + 1} / 0{featuredProjects.length} · {project.category}</p>
                <h3 className="text-3xl font-semibold leading-tight md:text-5xl">{project.title}</h3>
                <div className="mt-auto pt-5">
                  <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
                    {(project.metrics ?? []).map((metric) => <span key={metric.value} className="text-xs font-medium text-brand-cream/75">{metric.value}</span>)}
                  </div>
                  <p className="max-w-lg text-sm leading-relaxed text-brand-cream/65">{(project.metrics ?? []).map((metric) => metric.label).filter(Boolean).join(" ")}</p>
                  {project.link && project.link !== "#" && <Button asChild variant="ghost" className="mt-4 px-0 text-brand-orange hover:bg-transparent hover:text-brand-cream">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel || "View project"} <ArrowUpRight aria-hidden="true" /></a>
                  </Button>}
                </div>
              </div>
              <img className="home-project-image" src={project.image} alt={`${project.title} project`} loading="lazy" />
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button asChild className="bg-brand-orange px-6 text-brand-navy hover:bg-brand-orange/90"><a href={content.ctaLink || "/services"}>{content.ctaLabel} <ArrowRight aria-hidden="true" /></a></Button>
        </div>
      </div>
    </section>
  );
}
