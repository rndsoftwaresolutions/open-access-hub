import { createFileRoute } from "@tanstack/react-router";
import { AdminSectionPage } from "@/components/admin/AdminSections";

export const Route = createFileRoute("/_authenticated/admin/$section")({
  head: ({ params }) => {
    const label = params.section.charAt(0).toUpperCase() + params.section.slice(1);
    return { meta: [
      { title: `${label} | R&D Content Studio` }, { name: "description", content: `Manage ${label.toLowerCase()} in the R&D content dashboard.` },
      { property: "og:title", content: `${label} | R&D Content Studio` }, { property: "og:description", content: `Manage ${label.toLowerCase()} in the R&D content dashboard.` },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
    ] };
  },
  component: AdminSectionPage,
});
