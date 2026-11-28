import { createFileRoute } from "@tanstack/react-router";
import Page from "@/muftlo/pages/blog-post";
import { getPublicContentSeo } from "@/lib/content.functions";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => getPublicContentSeo({ data: { kind: "blog", slug: params.slug } }),
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | R&D Journal` : "R&D Software Solutions Blog";
    const description = loaderData?.description ?? "Read digital marketing insights from the R&D Software Solutions blog.";
    const image = typeof loaderData?.cover === "string" && loaderData.cover.startsWith("https://") ? loaderData.cover : undefined;
    return { meta: [
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      { title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description },
      ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
    ] };
  },
  component: Page,
});
