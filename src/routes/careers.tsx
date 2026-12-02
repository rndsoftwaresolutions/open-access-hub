import { createFileRoute } from "@tanstack/react-router";
import Page from "@/muftlo/pages/careers";
import { publicJobsQuery } from "@/muftlo/jobs-query";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Careers at R&D Software Solutions" },
      { name: "description", content: "Open roles at R&D Software Solutions in Jaipur and Bengaluru: development, design, marketing and creative." },
      { property: "og:title", content: "Careers at R&D Software Solutions" },
      { property: "og:description", content: "Open roles at R&D Software Solutions in Jaipur and Bengaluru: development, design, marketing and creative." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publicJobsQuery),
  errorComponent: () => <p className="p-20 text-center">Careers could not be loaded. Please refresh.</p>,
  notFoundComponent: () => <p className="p-20 text-center">Not found.</p>,
  component: Page,
});
