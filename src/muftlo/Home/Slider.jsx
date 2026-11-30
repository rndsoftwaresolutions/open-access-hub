import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePageSection } from "@/muftlo/SiteContent";
import { visibleCollectionItems } from "@/muftlo/section-collections";
import "./Slider.css";

export default function BrandStories() {
  const section = usePageSection("home", "brands");
  const { content } = section;
  const stories = visibleCollectionItems(content.items);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);

  useEffect(() => {
    if (!stories.length || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % stories.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, stories.length]);

  useEffect(() => setActive(0), [stories.length]);
  if (section.published === false || !stories.length) return null;

  return (
    <section className="brand-stories" aria-labelledby="brand-stories-title" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; setPaused(true); }}
      onTouchEnd={(event) => {
        const end = event.changedTouches[0]?.clientX;
        if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 35) {
          setActive((value) => (value + (end < touchStart.current ? 1 : -1) + stories.length) % stories.length);
        }
        touchStart.current = null;
        setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          setActive((value) => (value + (event.key === "ArrowRight" ? 1 : -1) + stories.length) % stories.length);
        }
      }}>
      <h2 id="brand-stories-title" className="text-4xl md:text-5xl font-bold">{content.title}<br /><span>{content.titleAccent}</span></h2>
      <div className="brand-stories-stage">
        {stories.map((story, index) => {
          const offset = (index - active + stories.length + Math.floor(stories.length / 2)) % stories.length - Math.floor(stories.length / 2);
          const selected = offset === 0;
          return (
            <article key={story.name} className="brand-story" data-slot={offset} aria-hidden={!selected}>
              <div className="brand-story-copy">
                <h3>{story.title}</h3>
                <div>
                  <blockquote>“{story.quote}”</blockquote>
                  <p className="brand-story-author">{story.person}<span>{story.role}</span></p>
                </div>
              </div>
              <div className="brand-story-image">
                <img src={story.image} alt={story.name} draggable="false" />
                <strong>{story.name}</strong>
              </div>
              {!selected && <Button variant="ghost" className="brand-story-select" tabIndex={-1} aria-label={`Show ${story.name}`} onClick={() => setActive(index)} />}
            </article>
          );
        })}
      </div>
      <div className="brand-story-dots" role="group" aria-label="Choose a brand">
        {stories.map((story, index) => <Button key={story.name} variant="ghost" size="icon" className="brand-story-dot" aria-label={`Show ${story.name}`} aria-pressed={index === active} onClick={() => setActive(index)}><span /></Button>)}
      </div>
    </section>
  );
}