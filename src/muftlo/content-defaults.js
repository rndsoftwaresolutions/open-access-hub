import { getSiteMedia } from "@/muftlo/site-media";

import { homeSections } from "@/muftlo/Home/home-section-data";
import { careerSections, careerHeader } from "@/muftlo/Careers/career-data";

export const defaultSections = [
  ...homeSections,
  ...careerSections,
  {
    page: "global",
    section: "brand",
    title: "Brand & navigation",
    content: {
      brandName: "R&D Software Solutions",
      contactLabel: "Contact Us",
      logo: getSiteMedia("rd-logo.png"),
    },
  },
  {
    page: "global",
    section: "contact",
    title: "Footer contact & social links",
    content: {
      email: "rndsoftwaresolution@gmail.com",
      phone: "+91 96800 74485",
      address: "Durgapura, Near Flyover, Jaipur, Rajasthan 302018",
      addressTwo: "Arekere Gate, Bannerghatta Road, Bengaluru, Karnataka 560076",
      whatsapp: "https://walink.me/34lcgt",
      instagram: "https://www.instagram.com/rndsoftwaresolutions/",
      linkedin: "https://www.linkedin.com/in/rndsoftwaresolutions/",
      facebook: "https://www.facebook.com/profile.php?id=61585869575151",
      youtube: "https://www.youtube.com/@RNDSoftwareSolutions",
      x: "https://x.com/rndsoftwaresol",
    },
  },
  {
    page: "home",
    section: "hero",
    title: "Home opening section",
    content: {
      title: "R&D Software Solutions",
      tagline: "Marketing Universe For The Lead Outcomes",
      trustedText: "Trusted by India's Top Brands and still Growing.",
      ratingText: "4.9 / 5 Google Rating",
      ctaLabel: "Discuss Your Project",
      googleLogo: getSiteMedia("googleLogo.png"),
      metaLogo: getSiteMedia("metaLogo.png"),
    },
  },
  {
    page: "blog",
    section: "header",
    title: "Blog opening section",
    content: {
      eyebrow: "Our Journal",
      title: "Insights to Grow Your Brand",
      description: "Guides and stories on marketing, web and production from the R&D desk.",
    },
  },
  {
    page: "products",
    section: "header",
    title: "Products listing introduction",
    content: {
      eyebrow: "All products",
      title: "Pick the tool your team needs",
      description: "Every product comes with setup help, training for your team and support from the R&D crew.",
      heroEyebrow: "The R&D product studio",
      heroTitle: "Less busywork.",
      heroAccent: "More business.",
      heroDescription: "Thoughtful software for the work that keeps your company moving — designed to feel clear from day one.",
      heroCta: "Explore the products",
    },
  },
  {
    page: "about",
    section: "intro",
    title: "About us introduction",
    content: {
      eyebrow: "About",
      title: "Us",
      paragraphOne: "R&D Software Solutions started with a passion for creativity and a vision to transform digital storytelling. What began as an idea soon turned into a mission: helping businesses engage meaningfully, build identity, and grow through powerful digital strategies.",
      paragraphTwo: "At R&D Software Solutions, we combine innovation, strategic thinking, and data-driven insights with bold creativity. We believe marketing should be effortless, smart, and genuinely transformative.",
      image: getSiteMedia("muftloBlog.jpg"),
      points: ["Passionate about client success", "Building brand relationships", "Driven by creativity", "Crafting digital experiences", "Delivering excellence", "Turning ideas into impact"],
    },
  },
  {
    page: "services",
    section: "header",
    title: "Services page introduction",
    content: {
      title: "Our Services",
      description: "Strategy, creativity and technology brought together to grow your brand.",
    },
  },
  {
    page: "services",
    section: "showcase",
    title: "Services opening slider",
    content: {
      items: [
        { title: "Web Development", location: "Digital experiences", description: "Distinctive, high-performing websites designed around your business and built to turn visitors into customers.", image: getSiteMedia("Dots.jpg") },
        { title: "AI Automation", location: "Smarter workflows", description: "Practical AI tools and automations that simplify everyday work, connect your systems, and give your team more time.", image: getSiteMedia("interactive-card.jpg") },
        { title: "App Development", location: "Mobile experiences", description: "Useful, intuitive mobile applications shaped around the people who use them and the goals your business needs to reach.", image: getSiteMedia("Sondaryam.jpg") },
        { title: "Digital Marketing", location: "Growth & visibility", description: "Research-led campaigns that bring your brand to the right audience, grow qualified traffic, and make results measurable.", image: getSiteMedia("Best Digital Marketing.jpg") },
        { title: "Photo & Video", location: "Content & creative", description: "Memorable photography and video that tell your story clearly and give every campaign something worth looking at.", image: getSiteMedia("The Wood A.jpg") },
        { title: "Branding & Design", location: "Identity & direction", description: "A consistent visual identity and thoughtful creative direction that help your brand feel recognizable everywhere.", image: getSiteMedia("Pastelli.jpg") },
      ],
    },
  },
  {
    page: "careers",
    section: "header",
    title: "Careers page introduction",
    content: {
      ...careerHeader,
      titleLineOne: "Build Something",
      titleAccent: "Extraordinary",
      description: "Join our talented team and help shape the future of digital innovation.",
      heroTitle: "Build Your Future.",
      heroAccent: "What’s Next.",
      heroDescription: "Join a team that believes in innovation, collaboration and constant growth.",
      roles: ["Frontend Developer", "Backend Developer", "Fullstack Developer", "UI/UX Designer", "Marketing Executive", "Content Writer"],
    },
  },
  {
    page: "contact",
    section: "header",
    title: "Contact page introduction",
    content: {
      title: "Connect with us",
      description: "Our incredible team brings a world of creativity into your business. Contact us to learn more about the best digital marketing strategies tailored for your brand.",
    },
  },
];

export const systemSection = {
  page: "system",
  section: "content-v1",
  title: "Content import status",
  content: { imported: true },
};
