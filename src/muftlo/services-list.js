// Service names offered by R&D Software Solutions, used by forms and the footer.
export const serviceGroups = [
  { title: "Development & Tech", items: ["Website Development", "App Development (iOS & Android)", "SaaS Development", "AI Automations & Custom AI Agents", "E-Commerce Solutions (Shopify, WooCommerce)", "UI/UX Design & Prototyping", "Software & API Integrations"] },
  { title: "Digital Marketing & Growth", items: ["Social Media Marketing", "SEO (Search Engine Optimization)", "Google Ads / Meta Ads (PPC & Paid Media)", "360 Marketing", "Email & WhatsApp Marketing", "Conversion Rate Optimization (CRO)", "Influencer & Affiliate Marketing"] },
  { title: "Brand & Creative", items: ["Branding & Strategies", "Content Strategy & Copywriting", "Video Production & Motion Graphics", "Graphic Design & Visual Identity"] },
];
export const allServices = serviceGroups.flatMap((group) => group.items);
