import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, CheckCircle2, Code2, Megaphone } from "lucide-react";
import Link from "@/muftlo/next/link";
import { getSiteMedia } from "@/muftlo/site-media";
import aiChatbots from "@/assets/services/ai-chatbots.jpg.asset.json";
import aiWorkflow from "@/assets/services/ai-workflow.jpg.asset.json";
import aiCrm from "@/assets/services/ai-crm.jpg.asset.json";
import aiInsights from "@/assets/services/ai-insights.jpg.asset.json";
import appNative from "@/assets/services/app-native.jpg.asset.json";
import appUiux from "@/assets/services/app-uiux.jpg.asset.json";

export const serviceCategories = [
  {
    id: "development-tech",
    title: "Development & Tech",
    eyebrow: "Build & scale",
    icon: Code2,
    intro: "Websites, apps, SaaS platforms and AI agents engineered for speed, security and growth.",
    cover: getSiteMedia("Dots.jpg"),
    items: [
      { title: "Website Development", description: "Fast, responsive business websites built to convert visitors into customers.", advantages: "SEO-ready structure, quick load times and easy content updates.", image: getSiteMedia("image.png") },
      { title: "App Development (iOS & Android)", description: "Native and cross-platform mobile apps with smooth, intuitive experiences.", advantages: "One partner from idea to App Store and Play Store launch.", image: appNative.url },
      { title: "SaaS Development", description: "Subscription software products with dashboards, billing and secure user accounts.", advantages: "Scalable architecture ready for thousands of users.", image: getSiteMedia("webDev.jpg") },
      { title: "AI Automations & Custom AI Agents", description: "Custom AI assistants and automated workflows that save hours every week.", advantages: "Lower costs, faster responses and 24/7 availability.", image: aiWorkflow.url },
      { title: "E-Commerce Solutions (Shopify, WooCommerce)", description: "Online stores on Shopify and WooCommerce with secure payments and smooth checkout.", advantages: "More orders, easy inventory and mobile-first shopping.", image: getSiteMedia("E-Commerce-Development-Bloom-IT.jpg") },
      { title: "UI/UX Design & Prototyping", description: "Research-led interfaces and clickable prototypes before a line of code is written.", advantages: "Clearer journeys, happier users and fewer costly rebuilds.", image: appUiux.url },
      { title: "Software & API Integrations", description: "Connect your CRM, payments, ERP and tools so data flows automatically.", advantages: "No double entry and one reliable source of truth.", image: aiCrm.url },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Growth",
    eyebrow: "Reach & revenue",
    icon: Megaphone,
    intro: "Data-driven campaigns that put your brand in front of the right people and turn attention into revenue.",
    cover: getSiteMedia("Best Digital Marketing.jpg"),
    items: [
      { title: "Social Media Marketing", description: "Content calendars, community management and campaigns across Instagram, LinkedIn and YouTube.", advantages: "Consistent presence, stronger engagement and loyal followers.", image: getSiteMedia("blog240624044117.jpg") },
      { title: "SEO (Search Engine Optimization)", description: "Technical, on-page and content SEO that lifts your rankings on Google.", advantages: "Steady organic traffic and lasting credibility.", image: getSiteMedia("Search_Engine_Optimization.webp") },
      { title: "Google Ads / Meta Ads (PPC & Paid Media)", description: "Paid campaigns on Google, Facebook and Instagram, optimised for leads and sales.", advantages: "Measurable ROI and instant visibility.", image: getSiteMedia("google-ads-courses.png") },
      { title: "360 Marketing", description: "An integrated plan across online and offline channels with one clear brand voice.", advantages: "Every channel working together toward one goal.", image: getSiteMedia("Cover.Search-engine-marketing.jpg") },
      { title: "Email & WhatsApp Marketing", description: "Automated email and WhatsApp journeys that nurture leads and bring customers back.", advantages: "High open rates and personal, timely conversations.", image: aiChatbots.url },
      { title: "Conversion Rate Optimization (CRO)", description: "Testing and refining pages and funnels so more visitors take action.", advantages: "More leads from the same traffic.", image: aiInsights.url },
      { title: "Influencer & Affiliate Marketing", description: "Partnerships with creators and affiliates who speak to your audience.", advantages: "Trusted recommendations and performance-based growth.", image: getSiteMedia("The Wood A.jpg") },
    ],
  },
  {
    id: "brand-creative",
    title: "Brand & Creative",
    eyebrow: "Identity & story",
    icon: Camera,
    intro: "Strategy, words, visuals and video that make your brand impossible to ignore.",
    cover: getSiteMedia("video-production-crew.jpg"),
    items: [
      { title: "Branding & Strategies", description: "Positioning, naming and brand strategy that sets you apart.", advantages: "A clear, memorable brand customers trust.", image: getSiteMedia("Pastelli.jpg") },
      { title: "Content Strategy & Copywriting", description: "Website copy, campaigns and content plans written to persuade.", advantages: "Words that rank, engage and sell.", image: getSiteMedia("marketing-promotional-campaign.jpg") },
      { title: "Video Production & Motion Graphics", description: "Brand films, reels, explainers and motion graphics from script to screen.", advantages: "Scroll-stopping stories that boost reach.", image: getSiteMedia("video-production-tips.webp") },
      { title: "Graphic Design & Visual Identity", description: "Logos, colour systems, social creatives and print collateral.", advantages: "A consistent, professional look everywhere.", image: getSiteMedia("il_fullxfull.6607106719_ha19.jpg") },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function CategoryNav({ activeId }) {
  const barRef = useRef(null);

  // On small screens the pill bar scrolls sideways; keep the active pill visible.
  useEffect(() => {
    const bar = barRef.current;
    const pill = bar?.querySelector(`[href="#${activeId}"]`);
    if (bar && pill) bar.scrollTo({ left: pill.offsetLeft - 16, behavior: "smooth" });
  }, [activeId]);

  return (
    <nav aria-label="Service categories" className="sticky top-24 z-30 mx-auto max-w-7xl px-5 md:px-8">
      <div ref={barRef} className="relative -mx-1 flex gap-2 overflow-x-auto rounded-full border border-brand-cream/10 bg-brand-navy/80 p-1.5 backdrop-blur-md [scrollbar-width:none] md:mx-auto md:w-max">
        {serviceCategories.map((category) => {
          const Icon = category.icon;
          const isActive = activeId === category.id;
          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${isActive ? "text-brand-navy" : "text-brand-cream/70 hover:text-brand-cream"}`}
            >
              {isActive && (
                <motion.span layoutId="service-nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-orange" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <Icon aria-hidden="true" size={15} />
              {category.title}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function ServiceCard({ item, index, compact }) {
  return (
    <motion.article
      variants={fadeUp}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-cream/10 bg-gradient-to-b from-brand-cream/[0.07] to-brand-cream/[0.02] transition-all duration-500 hover:-translate-y-2 hover:border-brand-orange/60 hover:shadow-[0_24px_60px_-24px] hover:shadow-brand-orange/40"
    >
      <div className={`relative overflow-hidden ${compact ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-brand-cream/20 bg-brand-navy/70 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-brand-orange backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-brand-orange text-brand-navy opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className={`font-semibold leading-snug text-brand-cream ${compact ? "text-lg" : "text-xl"}`}>{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-brand-cream/70">{item.description}</p>
        {item.advantages && (
          <div className="mt-auto pt-5">
            <div className="border-t border-brand-cream/10 pt-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
                <CheckCircle2 aria-hidden="true" size={14} /> Advantages
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-cream/60">{item.advantages}</p>
            </div>
          </div>
        )}
      </div>
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand-orange transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

function CategorySection({ category, number }) {
  const Icon = category.icon;
  const compact = category.items.length === 4;
  const flipped = number % 2 === 0;

  return (
    <section id={category.id} aria-labelledby={`${category.id}-title`} className="scroll-mt-40 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mb-8 overflow-hidden rounded-3xl border border-brand-cream/10 md:mb-10"
        >
          <img src={category.cover} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className={`absolute inset-0 ${flipped ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-brand-navy via-brand-navy/90 to-brand-navy/40`} />
          <div aria-hidden="true" className="absolute inset-0 bg-brand-navy/30" />
          <div className={`relative flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-end md:justify-between md:p-12 ${flipped ? "md:flex-row-reverse md:text-right" : ""}`}>
            <div className="max-w-xl">
              <div className={`mb-4 flex items-center gap-3 ${flipped ? "md:justify-end" : ""}`}>
                <span className="grid size-11 place-items-center rounded-xl bg-brand-orange text-brand-navy">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
                  {String(number).padStart(2, "0")} / {category.eyebrow}
                </span>
              </div>
              <h2 id={`${category.id}-title`} className="text-3xl font-extrabold leading-[1.05] text-brand-cream sm:text-4xl md:text-5xl">
                {category.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-cream/75 md:text-lg">{category.intro}</p>
            </div>
            <div className={`flex shrink-0 flex-col gap-3 ${flipped ? "md:items-start" : "md:items-end"}`}>
              <span className="text-sm text-brand-cream/60">
                <span className="text-2xl font-bold text-brand-cream">{category.items.length}</span> services
              </span>
              <Link href="/contact" className="inline-flex w-max items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-cream">
                Start a project <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className={`grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 ${compact ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {category.items.map((item, index) => (
            <ServiceCard key={item.title} item={item} index={index} compact={compact} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function ServiceCategories() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    serviceCategories.forEach((category) => {
      const el = document.getElementById(category.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative pt-12 md:pt-16">
      <div className="mx-auto mb-8 max-w-3xl px-5 text-center md:mb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">What we offer</p>
        <h2 className="text-3xl font-extrabold leading-tight text-brand-cream md:text-5xl">Everything your brand needs to grow</h2>
        <p className="mt-4 text-base text-brand-cream/65 md:text-lg">Three focused teams, one partner. Pick a service to explore what we do.</p>
      </div>
      <CategoryNav activeId={activeId} />
      {serviceCategories.map((category, index) => (
        <CategorySection key={category.id} category={category} number={index + 1} />
      ))}
    </div>
  );
}
