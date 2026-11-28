import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/services", "/services"],
    ["/about", "/about"],
    ["/contact", "/contact"],
    ["/careers", "/careers"],
    ["/products", "/products/"],
    ["/product detail", "/products/rd-suite"],
    ["/products", "/products/"],
    ["/product detail", "/products/rd-suite"],
    ["/blog", "/blog/"],
    ["/blog article", "/blog/muftlo-digital-growth"],
    ["administrator sign in", "/auth"],
    ["password reset", "/reset-password"],
    ["administrator overview", "/admin"],
    ["administrator blog editor", "/admin/blog"],
    ["administrator media library", "/admin/media"],
  ])("matches the migrated %s page", (_label, path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
