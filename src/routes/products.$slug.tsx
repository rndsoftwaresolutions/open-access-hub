import { createFileRoute } from "@tanstack/react-router";
import Page from "@/muftlo/pages/product-detail";
import { getProduct } from "@/muftlo/Products/products-data";
import { getPublicContentSeo } from "@/lib/content.functions";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => getPublicContentSeo({ data: { kind: "product", slug: params.slug } }),
  head: ({ params, loaderData }) => {
    const product = getProduct(params.slug);
    const title = loaderData ? `${loaderData.title} | R&D Software Solutions` : product ? `${product.name} | R&D Software Solutions` : "Product | R&D Software Solutions";
    const description = loaderData?.description ?? (product ? `${product.tagline} ${product.summary}` : "Software products by R&D Software Solutions.");
    const image = typeof loaderData?.cover === "string" && loaderData.cover.startsWith("https://") ? loaderData.cover : undefined;
    return {
      meta: [
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: Page,
});
