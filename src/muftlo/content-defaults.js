import { getSiteMedia } from "@/muftlo/site-media";

export const defaultSections = [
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
      email: "info@muftlo.com",
      phone: "+91-78777 31096",
      address: "E45A, Garden Street, near Fort Restaurant, Lal Bahadur Nagar, Chandrakala Colony, Durgapura, Jaipur, Rajasthan 302018",
      instagram: "https://www.instagram.com/muftlo",
      linkedin: "https://www.linkedin.com/company/muftlo",
      facebook: "https://www.facebook.com/p/Muftlo-100095111054351/",
      youtube: "https://www.youtube.com/@Muftlo",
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
    page: "careers",
    section: "header",
    title: "Careers page introduction",
    content: {
      title: "Build what brands remember.",
      description: "Join a team that pairs bold ideas with careful craft and measurable outcomes.",
    },
  },
  {
    page: "contact",
    section: "header",
    title: "Contact page introduction",
    content: {
      title: "Let's make something remarkable.",
      description: "Tell us where your brand is going. We’ll help you find the clearest way forward.",
    },
  },
];

export const systemSection = {
  page: "system",
  section: "content-v1",
  title: "Content import status",
  content: { imported: true },
};
