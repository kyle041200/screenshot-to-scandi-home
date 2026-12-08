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

  it("matches the Work With Me page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/work-with-me").at(-1)?.routeId).toBe("/work-with-me");
  });

  it("matches the My Approach page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/my-approach").at(-1)?.routeId).toBe("/my-approach");
  });

  it("matches the Meet Janet page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/meet-janet").at(-1)?.routeId).toBe("/meet-janet");
  });

  it("matches the Free Leadership Tools page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/free-leadership-tools").at(-1)?.routeId).toBe("/free-leadership-tools");
  });

  it("matches The Book page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/the-book").at(-1)?.routeId).toBe("/the-book");
  });

  it("matches the Resource Library page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/resource-library").at(-1)?.routeId).toBe("/resource-library");
  });

  it("matches the Articles page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/articles").at(-1)?.routeId).toBe("/articles");
  });

  it("matches an individual article page under /articles", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/articles/leading-when-the-old-answers-no-longer-work").at(-1)?.routeId).toBe("/articles_/$slug");
  });
});
