import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { articles, findArticle, relatedArticles } from "@/lib/articles";

// Every card on /articles links to a detail page, so a duplicate slug or a missing
// placeholder image would break the reading flow.
describe("Article collection", () => {
  it("has six placeholder articles with unique slugs", () => {
    expect(articles).toHaveLength(6);
    expect(new Set(articles.map(article => article.slug)).size).toBe(6);
  });

  it("points every article at an image that exists in public", () => {
    for (const article of articles) {
      expect(existsSync(resolve(process.cwd(), "public", article.image.replace(/^\//, ""))), article.image).toBe(true);
    }
  });

  it("finds an article by slug and leaves it out of its own related list", () => {
    const article = findArticle("the-quiet-work-of-building-trust");
    expect(article?.title).toBe("The Quiet Work of Building Trust");
    expect(findArticle("not-a-real-article")).toBeUndefined();

    const related = relatedArticles("the-quiet-work-of-building-trust", 3);
    expect(related).toHaveLength(3);
    expect(related.some(item => item.slug === "the-quiet-work-of-building-trust")).toBe(false);
  });
});
