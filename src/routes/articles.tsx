import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";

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
              <article className="article-card" key={article.slug}>
                <Link to="/articles/$slug" params={{ slug: article.slug }} className="article-card-link">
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
                </Link>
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
