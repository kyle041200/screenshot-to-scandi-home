import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const articles = [
  {
    title: "Leading When the Old Answers No Longer Work",
    excerpt: "A reflection on finding your footing when familiar leadership playbooks no longer fit the moment.",
    image: "/article-placeholders/old-answers.svg",
  },
  {
    title: "The Capacity to Stay With What Matters",
    excerpt: "Why meaningful development often begins with our ability to remain present, curious, and open.",
    image: "/article-placeholders/capacity.svg",
  },
  {
    title: "Seeing the System, Not Just the Symptoms",
    excerpt: "A wider lens for understanding the patterns beneath recurring challenges in teams and organizations.",
    image: "/article-placeholders/systems.svg",
  },
  {
    title: "Beyond Reactivity: Creating Space to Choose",
    excerpt: "Exploring the small but significant shift from automatic responses to more intentional leadership.",
    image: "/article-placeholders/reactivity.svg",
  },
  {
    title: "The Quiet Work of Building Trust",
    excerpt: "Trust grows through everyday interactions. Here is a thoughtful look at what helps it take root.",
    image: "/article-placeholders/trust.svg",
  },
  {
    title: "Becoming Who Your Next Chapter Requires",
    excerpt: "A different way to think about growth—not as self-improvement, but as developing new capacity.",
    image: "/article-placeholders/next-chapter.svg",
  },
];

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles & Insights | Learning2LEAD" },
      { name: "description", content: "Perspectives on leadership, systems thinking, capacity, trust, and meaningful change from Learning2LEAD." },
      { property: "og:title", content: "Articles & Insights | Learning2LEAD" },
      { property: "og:description", content: "Fresh perspectives on leadership, change, and regenerative thinking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticlesPage,
});

function ArticlesPage() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);

  return <>
    <SiteHeader onContact={() => setDialog("contact")} onResources={() => setDialog("resources")} />
    <main className="articles-page">
      <section className="articles-section" aria-labelledby="articles-title">
        <div className="page-width">
          <h1 id="articles-title">Articles &amp; Insights</h1>
          <div className="articles-grid">
            {articles.map(article => (
              <article className="article-card" key={article.title}>
                <img
                  className="article-card-image"
                  src={article.image}
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                />
                <div className="article-card-copy">
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <SiteFooter onContact={() => setDialog("contact")} onResources={() => setDialog("resources")} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}>
      <DialogContent className="booking-dialog">
        <DialogTitle>{dialog === "resources" ? "Insights & Resources" : "Let's start a conversation."}</DialogTitle>
        <DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription>
      </DialogContent>
    </Dialog>
  </>;
}
