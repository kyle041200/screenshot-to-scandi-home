import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// Expandable sections must stay native HTML so CloneWebX can carry them into
// Gutenberg as a working Custom HTML block, with no React runtime involved.
const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

const meetJanet = read("../../src/routes/meet-janet.tsx");
const theBook = read("../../src/routes/the-book.tsx");
const styles = read("../../src/styles.css");

const storyPanel = meetJanet.slice(
  meetJanet.indexOf("<details className=\"meet-story-details\">"),
  meetJanet.indexOf("</details>"),
);

describe("Expandable sections are native HTML for WordPress transfer", () => {
  it("builds the Meet Janet biography toggle from details and summary", () => {
    expect(storyPanel.length).toBeGreaterThan(0);
    expect(storyPanel).toContain("<summary className=\"page-width meet-read-more-bar\">");
  });

  it("keeps the whole biography as literal markup inside the toggle", () => {
    expect(storyPanel).toContain("I spent 27 years working within global organizations");
    expect(storyPanel).toContain("I began learning—and unlearning—in a different way.");
    // Nothing here is inserted or removed by React state: no conditional
    // rendering, no data-driven rendering, just the literal biography.
    expect(storyPanel).not.toContain("useState");
    expect(storyPanel).not.toContain("&&");
    expect(storyPanel).not.toContain(".map(");
  });

  it("shows Read More / Read Less and moves the chevron with CSS only", () => {
    expect(styles).toContain(".meet-story-details[open] .meet-read-more-closed { display: none; }");
    expect(styles).toContain(".meet-story-details[open] .meet-read-more-open { display: inline; }");
    expect(styles).toContain(".meet-story-details[open] .meet-read-more-chevron { transform: rotate(180deg); }");
  });

  it("builds every book FAQ answer from details and summary", () => {
    expect(theBook).toContain("<details className=\"book-faq-item\"");
    expect(theBook).toContain("<summary className=\"book-faq-question\">");
    expect(styles).toContain(".book-faq-item[open] .book-faq-chevron { transform: rotate(180deg); }");
  });

  it("never pulls the React accordion component into either page", () => {
    expect(meetJanet).not.toContain("components/ui/accordion");
    expect(theBook).not.toContain("components/ui/accordion");
  });
});
