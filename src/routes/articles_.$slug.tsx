import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { findArticle, relatedArticles } from "@/lib/articles";
import { useState } from "react";

export const Route = createFileRoute("/articles_/$slug")({
  loader: ({ params }) => {
    const article = findArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} | Learning2LEAD` : "Article | Learning2LEAD" },
      {
        name: "description",
        content: loaderData?.excerpt ?? "Perspectives on leadership, systems thinking, and meaningful change from Learning2LEAD.",
      },
      { property: "og:title", content: loaderData ? `${loaderData.title} | Learning2LEAD` : "Article | Learning2LEAD" },
      {
        property: "og:description",
        content: loaderData?.excerpt ?? "Perspectives on leadership, systems thinking, and meaningful change from Learning2LEAD.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: ArticleError,
  notFoundComponent: ArticleMissing,
  component: ArticlePage,
});

function ArticleMissing() {
  return <main className="article-missing"><div className="page-width">
    <h1>This article isn't here yet.</h1>
    <p>The piece you were looking for hasn't been published. The rest of the collection is still available.</p>
    <Button variant="editorial" asChild><Link to="/articles">Back to Articles &amp; Insights <ArrowUpRight /></Link></Button>
  </div></main>;
}

function ArticleError({ error }: ErrorComponentProps) {
  return <main className="article-missing"><div className="page-width">
    <h1>This article didn't load.</h1>
    <p>{error instanceof Error && error.message ? error.message : "Something went wrong while opening this page."}</p>
    <Button variant="editorial" asChild><Link to="/articles">Back to Articles &amp; Insights <ArrowUpRight /></Link></Button>
  </div></main>;
}

function ArticlePage() {
  const article = Route.useLoaderData();
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const more = relatedArticles(article.slug);

  return <>
    <SiteHeader onContact={() => setDialog("contact")} onResources={() => setDialog("resources")} />
    <main className="article-page">
      <header className="article-hero">
        <div className="page-width">
          <Link to="/articles" className="article-back"><ArrowLeft aria-hidden="true" /> Articles &amp; Insights</Link>
          <h1>{article.title}</h1>
          <p className="article-lede">{article.excerpt}</p>
          <p className="article-byline">By Janet Macaluso<span aria-hidden="true">·</span>{article.readTime}</p>
        </div>
        <img className="article-hero-image" src={article.image} alt="" width={1200} height={800} />
      </header>

      <article className="article-body">
        <p>There is a moment in most leadership seasons when the familiar moves stop working. The playbook that carried us here goes quiet, and what is left is a question we did not expect to be asked.</p>
        <p>It is tempting to fill that space quickly: a new initiative, a fresh framework, a decision that signals momentum. But the challenges that matter most rarely yield to speed. They ask for something slower and less comfortable — attention.</p>

        <h2>A different place to start</h2>
        <p>When a difficulty keeps returning, it is rarely because we have not tried hard enough. Often it is because we are still asking the question that created the situation in the first place. The assumptions underneath a plan are easy to miss while the plan is working.</p>
        <p>Starting differently means naming those assumptions out loud, in front of the people who live with them. It is a small move that changes the quality of a conversation: the room stops defending positions and begins examining the ground beneath them.</p>

        <blockquote className="article-pullquote">
          <span className="article-quote-mark" aria-hidden="true">“</span>
          <p>The most useful question is rarely the one that gets us to an answer fastest.</p>
        </blockquote>

        <h2>What this asks of us</h2>
        <ul className="article-list">
          <li>Notice the pattern before reaching for the solution.</li>
          <li>Hold the wider picture while working on the part directly in front of you.</li>
          <li>Stay present when the answer is not yet clear.</li>
        </ul>
        <p>None of these are techniques. They are capacities, and capacities are developed rather than installed. They grow through practice, honest reflection, and the willingness to be wrong in public.</p>

        <h2>Carrying it into the everyday</h2>
        <p>The real test is not the offsite or the strategy session. It is the Tuesday afternoon conversation, the hiring decision, the meeting where something important is left unsaid.</p>
        <p>This is where development becomes visible: not in a new plan, but in the way people begin to speak with one another, and in what they feel able to bring forward.</p>
        <p>We are not looking for perfection. We are looking for the next honest step, taken together.</p>

        <p className="article-note">Placeholder draft — the text and image in this article will be replaced with the final version.</p>
      </article>

      <div className="article-cta">
        <div className="page-width">
          <Button variant="editorial" asChild><Link to="/my-approach">Explore My Approach <ArrowUpRight /></Link></Button>
          <Button variant="text" asChild><Link to="/articles">Back to all articles <ArrowUpRight /></Link></Button>
        </div>
      </div>

      {more.length > 0 && <section className="article-more" aria-labelledby="article-more-title">
        <div className="page-width">
          <h2 id="article-more-title">Continue reading</h2>
          <div className="article-more-grid">
            {more.map(item => <article className="article-card" key={item.slug}>
              <Link to="/articles/$slug" params={{ slug: item.slug }} className="article-more-link">
                <img className="article-card-image" src={item.image} alt="" width={1200} height={800} loading="lazy" />
                <div className="article-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                </div>
              </Link>
            </article>)}
          </div>
        </div>
      </section>}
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
