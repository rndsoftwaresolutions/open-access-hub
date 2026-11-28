import { createFileRoute } from "@tanstack/react-router";
import { AdminOverview } from "@/components/admin/AdminSections";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [
    { title: "Dashboard Overview | R&D Content Studio" }, { name: "description", content: "Overview of editable R&D website content." },
    { property: "og:title", content: "Dashboard Overview | R&D Content Studio" }, { property: "og:description", content: "Overview of editable R&D website content." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: AdminOverview,
});
