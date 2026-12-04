import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { submitFreeToolsAccess } from "@/lib/free-tools.functions";
import janetNote from "@/assets/janet-note.png.asset.json";
import bundleBoard from "@/assets/resource-bundle-board.png.asset.json";

const UNLOCK_KEY = "l2l_free_tools_unlocked";

const leadingSelfTools = [
  {
    title: "The TIP Self-Assessment",
    description: "A reflective check-in across the six dimensions of life where transitions tend to gather — a way to see what's quietly shifting in your Purpose, your work, and your way of being right now.",
    cta: "Begin the Reflection",
  },
  {
    title: "The Enemies of Learning",
    description: "An honest look at the patterns that quietly close us down to learning — and the five worth staying with.",
    cta: "See the Patterns",
  },
];

const leadingSystemsTools = [
  {
    title: "The Beyond Business As Usual Diagnostic",
    description: "An honest look at where your team is actually operating — and where the patterns of \"business as usual\" might still be running the show.",
    cta: "Take the Diagnostic",
  },
  {
    title: "The Four Elements of Trust",
    description: "A practical way to see where trust is strong in an important relationship — and where the quiet work belongs.",
    cta: "Open the Workbook",
  },
];

export const Route = createFileRoute("/free-leadership-tools")({
  head: () => ({ meta: [
    { title: "Free Leadership Tools | Learning2LEAD" },
    { name: "description", content: "Explore four practical self-assessments and reflection tools designed to challenge conventional thinking and build leadership capacity." },
    { property: "og:title", content: "Free Leadership Tools | Learning2LEAD" },
    { property: "og:description", content: "Free tools to rethink how you lead. Develop your Self. Transform your Systems." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FreeLeadershipTools,
});

function FreeLeadershipTools() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submitAccess = useServerFn(submitFreeToolsAccess);

  useEffect(() => {
    if (window.localStorage.getItem(UNLOCK_KEY) === "1") setUnlocked(true);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = firstName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) { setError("Please enter your first name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) { setError("Please enter a valid email address."); return; }
    setError(null);
    setSubmitting(true);
    try {
      await submitAccess({ data: { firstName: trimmedName, email: trimmedEmail } });
      window.localStorage.setItem(UNLOCK_KEY, "1");
      setUnlocked(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to unlock right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");

  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="tools-page">
      <section className="tools-hero" aria-labelledby="tools-title"><div className="page-width">
        <div className="tools-hero-copy">
          <h1 id="tools-title">Free Tools to Rethink How You Lead.</h1>
          <p className="tools-subtitle">For Rebel Change Leaders. <span>Beyond Business as Usual.</span></p>
          <div className="prose">
            <p>Meaningful change begins with seeing things differently.</p>
            <p>Explore four practical self-assessments and reflection tools designed to challenge conventional thinking, uncover hidden patterns, and help you develop greater capacity—for yourself and the systems you lead.</p>
          </div>
          <p className="tools-mantra">Build capacity, not dependency.</p>
        </div>

        <div className={unlocked ? "tools-hero-grid is-unlocked" : "tools-hero-grid"}>
          <img className="tools-bundle" src={bundleBoard.url} alt="A gift board tied with an olive ribbon holding four cards: The TIP Self-Assessment, The Enemies of Learning, The Beyond Business As Usual Diagnostic, and The Four Elements of Trust" width={1428} height={1058} />
          <div className="tools-form-side">
            {!unlocked ? (
              <div className="tools-form-card" aria-labelledby="tools-form-title">
                <h2 id="tools-form-title">Get Instant Access to Your Free Leadership Tools</h2>
                <p className="tools-form-lead">Enter your details below to access the resource library.</p>
                <form onSubmit={handleSubmit} noValidate className="tools-form">
                  <div className="tools-field">
                    <label htmlFor="tools-first-name">First Name</label>
                    <input id="tools-first-name" name="firstName" type="text" autoComplete="given-name" placeholder="Your first name" value={firstName} onChange={e => setFirstName(e.target.value)} maxLength={100} required />
                  </div>
                  <div className="tools-field">
                    <label htmlFor="tools-email">Email Address</label>
                    <input id="tools-email" name="email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} maxLength={255} required />
                  </div>
                  {error && <p className="tools-form-error" role="alert">{error}</p>}
                  <Button variant="editorial" type="submit" disabled={submitting} className="tools-submit">
                    {submitting ? "Unlocking..." : "Unlock My Free Tools"} <ArrowRight />
                  </Button>
                  <p className="tools-form-note">Free access. No payment required.</p>
                </form>
              </div>
            ) : (
              <div className="tools-unlocked-banner" role="status">
                <CheckCircle2 aria-hidden="true" />
                <div>
                  <h2>Your Free Leadership Tools Are Unlocked</h2>
                  <p>Explore the self-assessments and reflection instruments below at your own pace.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div></section>

      {!unlocked ? (
        <section className="section tools-preview" aria-labelledby="tools-inside-title"><div className="page-width">
          <h2 id="tools-inside-title">What's Inside</h2>
          <div className="tools-preview-grid">
            <div className="tools-preview-col">
              <h3>Leading Self</h3>
              <p className="tools-col-note">For the inner work</p>
              <ul>{leadingSelfTools.map(tool => <li key={tool.title}>{tool.title}</li>)}</ul>
            </div>
            <div className="tools-preview-col">
              <h3>Leading Systems</h3>
              <p className="tools-col-note">For the wider view</p>
              <ul>{leadingSystemsTools.map(tool => <li key={tool.title}>{tool.title}</li>)}</ul>
            </div>
          </div>
          <p className="tools-attribution">Created by Janet Macaluso, Founder of Learning2LEAD and author of <em>Beyond Business As Usual</em>.</p>
        </div></section>
      ) : (
        <section className="section tools-library" aria-labelledby="tools-library-title"><div className="page-width">
          <div className="tools-library-header">
            <h2 id="tools-library-title">Self and System Development</h2>
            <p className="tools-library-sub">For Rebel Change Leaders and Conscious Capitalists</p>
            <p className="tools-library-lead">You've read the 5 myths stalling leadership and team growth. These are self-assessment instruments for building capacity, not dependency.</p>
          </div>
          <div className="tools-library-board">
            <p className="tools-board-thanks">As a small Thank You for your support</p>
            <div className="tools-library-columns">
              <div className="tools-library-col">
                <div className="tools-library-col-head"><h3>Leading Self</h3><p>For the inner work</p></div>
                <div className="tools-card-stack">
                  {leadingSelfTools.map(tool => (
                    <article key={tool.title} className="tools-card">
                      <h4>{tool.title}</h4>
                      <p>{tool.description}</p>
                      <Button variant="editorial" onClick={() => setActiveTool(tool.title)}>{tool.cta} <ArrowUpRight /></Button>
                    </article>
                  ))}
                </div>
              </div>
              <div className="tools-library-col">
                <div className="tools-library-col-head"><h3>Leading Systems</h3><p>For the wider view</p></div>
                <div className="tools-card-stack">
                  {leadingSystemsTools.map(tool => (
                    <article key={tool.title} className="tools-card">
                      <h4>{tool.title}</h4>
                      <p>{tool.description}</p>
                      <Button variant="editorial" onClick={() => setActiveTool(tool.title)}>{tool.cta} <ArrowUpRight /></Button>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="tools-attribution">Created by Janet Macaluso, Founder of Learning2LEAD and author of <em>Beyond Business As Usual</em>.</p>
        </div></section>
      )}

      <section className="tools-note" aria-label="A note from Janet"><div className="page-width tools-note-inner">
        <img className="tools-note-photo" src={janetNote.url} alt="Janet Macaluso" width={600} height={953} />
        <div className="tools-note-copy">
          <p>These tools are here to help you start.</p>
          <p>Use whichever one feels most alive for you right now.</p>
          <p className="tools-note-sign">— Janet</p>
        </div>
      </div></section>
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null || activeTool !== null} onOpenChange={open => { if (!open) { setDialog(null); setActiveTool(null); } }}><DialogContent className="booking-dialog">
      <DialogTitle>{activeTool ?? (dialog === "resources" ? "Insights & Resources" : "Let's start a conversation.")}</DialogTitle>
      <DialogDescription>{activeTool ? `${activeTool} will open here as soon as its interactive workbook link is connected.` : dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription>
    </DialogContent></Dialog>
  </>;
}