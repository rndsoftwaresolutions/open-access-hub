import { createFileRoute } from "@tanstack/react-router";
import AdminLayout from "@/components/admin/AdminLayout";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [
    { title: "Content Studio | R&D Software Solutions" }, { name: "description", content: "Manage R&D Software Solutions website content, stories, products and media." },
    { property: "og:title", content: "Content Studio | R&D Software Solutions" }, { property: "og:description", content: "Manage R&D Software Solutions website content, stories, products and media." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: AdminLayout,
});
