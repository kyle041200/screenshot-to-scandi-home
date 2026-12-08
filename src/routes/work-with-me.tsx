import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Network, UserRound, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader, goToSection } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import janet from "@/assets/janet.asset.json";
import janetSpeaking from "@/assets/janet-speaking.jpg.asset.json";
import teamTransformation from "@/assets/team-transformation.jpg.asset.json";
import janetWorkshop from "@/assets/janet-workshop.jpg.asset.json";

export const Route = createFileRoute("/work-with-me")({
  head: () => ({ meta: [
    { title: "Work With Me | Learning2LEAD" },
    { name: "description", content: "Three ways to grow with Janet Macaluso: personalized executive coaching, the Being & Becoming™ leadership community, and team transformation coaching." },
    { property: "og:title", content: "Work With Me | Learning2LEAD" },
    { property: "og:description", content: "Your leadership. Your people. Your possibilities. Develop your Self. Transform your Systems." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: janet.url },
    { name: "twitter:image", content: janet.url },
  ] }),
  component: WorkWithMe,
});

function FitList({ title, items }: { title: string; items: string[] }) {
  return <div className="work-fit"><h3>{title}</h3><ul>{items.map(item => <li key={item}><Check aria-hidden="true" strokeWidth={1.5} /><span>{item}</span></li>)}</ul></div>;
}

function WorkWithMe() {
  const [dialog, setDialog] = useState<"contact" | "interest" | "resources" | null>(null);
  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");
  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="work-page">
      <section className="work-hero" aria-labelledby="work-title">
        <img src={janet.url} alt="Janet Macaluso, founder of Learning2LEAD" fetchPriority="high" />
        <div className="page-width work-hero-content">
          <h1 id="work-title">Three Ways to Grow.<br />One Different Approach.</h1>
          <p className="work-subtitle">Your leadership. Your people. Your possibilities.</p>
          <div className="work-intro"><p>Meaningful change starts with a willingness to think differently.</p><p>Whether you're navigating your next chapter, growing alongside other change-makers, or transforming your leadership team, Learning2LEAD offers a different approach to development.</p><p>One that goes beyond conventional coaching to build the capabilities needed for lasting change.</p></div>
          <p className="work-mantra">Develop your Self. Transform your Systems.</p>
        </div>
      </section>

      <nav className="work-pathways" aria-label="Coaching pathways"><div className="page-width">
        <Button variant="text" onClick={() => goToSection("executive")}><UserRound />1:1 Executive Coaching<ArrowDown /></Button>
        <Button variant="text" onClick={() => goToSection("community")}><UsersRound />Leadership Community<ArrowDown /></Button>
        <Button variant="text" onClick={() => goToSection("transformation")}><Network />Team Transformation<ArrowDown /></Button>
      </div></nav>

      <section className="section work-offering" id="executive" aria-labelledby="executive-title"><div className="page-width work-offering-layout">
        <div className="work-offering-heading"><UserRound className="work-offering-icon" strokeWidth={1.2} aria-hidden="true" /><h2 id="executive-title">Become the Leader Your Next Chapter Demands.</h2><p className="work-program">Best Future Self Now™</p><img className="work-offering-photo" src={janetSpeaking.url} alt="Janet Macaluso speaking on stage at a leadership event" width={1086} height={724} loading="lazy" /></div>
        <div className="work-offering-copy"><div className="prose">
          <p>You've accomplished a great deal. But what brought you here may not be what takes you forward.</p>
          <p>Perhaps you're stepping into a bigger role, navigating a career transition, seeking greater influence, or questioning what your next meaningful contribution could look like.</p>
          <p>Through personalized executive coaching, Janet helps you challenge familiar thinking, uncover hidden patterns, and develop the clarity, resilience, and capabilities to lead with greater intention.</p>
        </div>
        <FitList title="This may be right for you if you're:" items={[
          "Navigating a significant leadership or career transition.",
          "Seeking greater influence, clarity, and confidence.",
          "Facing complex challenges that require new ways of thinking.",
          "Ready to move beyond familiar habits and develop your next-stage potential.",
        ]} />
        <p className="work-closing">Your next chapter deserves more than yesterday's thinking.</p>
        <Button variant="editorial" onClick={openContact}>Explore 1:1 Executive Coaching <ArrowUpRight /></Button></div>
      </div></section>

      <section className="section work-offering work-community" id="community" aria-labelledby="community-title"><div className="page-width work-offering-layout">
        <div className="work-offering-heading"><UsersRound className="work-offering-icon" strokeWidth={1.2} aria-hidden="true" /><h2 id="community-title">Grow Beyond What You Thought Possible. Together.</h2><p className="work-program">Being &amp; Becoming™</p><img className="work-offering-photo" src={janetWorkshop.url} alt="Nine workshop participants standing together and smiling in a conference space" width={1024} height={768} loading="lazy" /></div>
        <div className="work-offering-copy"><div className="prose">
          <p>Even the most accomplished leaders benefit from a community that challenges their thinking and expands their perspective.</p>
          <p>Being &amp; Becoming™ brings together ambitious executives, change-makers, and development-minded professionals who want to explore what it means to lead differently.</p>
          <p>Through thoughtful dialogue, shared experiences, and regenerative leadership practices, participants develop their own capabilities while learning alongside others committed to meaningful change.</p>
        </div>
        <FitList title="This community is designed for leaders who want to:" items={[
          "Connect with thoughtful, ambitious peers.",
          "Challenge conventional leadership assumptions.",
          "Explore new perspectives on complex challenges.",
          "Develop greater self-awareness, discernment, and resilience.",
          "Grow personally while contributing to something greater.",
        ]} />
        <p className="work-closing">Because leadership development shouldn't happen in isolation.</p>
        <p className="work-interest-note">The Being &amp; Becoming™ community is currently taking shape. Join the interest list to learn more as plans develop.</p>
        <Button variant="editorial" onClick={() => setDialog("interest")}>Join the Interest List <ArrowUpRight /></Button></div>
      </div></section>

      <section className="section work-offering" id="transformation" aria-labelledby="transformation-title"><div className="page-width work-offering-layout">
        <div className="work-offering-heading"><Network className="work-offering-icon" strokeWidth={1.2} aria-hidden="true" /><h2 id="transformation-title">Transform How Your Team Thinks, Collaborates, and Creates Results.</h2><p className="work-program">Beyond Business as Usual</p><img className="work-offering-photo" src={teamTransformation.url} alt="A large group of workshop participants gathered together for a photograph" width={1008} height={778} loading="lazy" /></div>
        <div className="work-offering-copy"><div className="prose">
          <p>Your organization has ambitious goals. But does your leadership team have the collective capabilities to achieve them?</p>
          <p>When teams operate in silos, react rather than anticipate, or struggle to turn strategic ambitions into meaningful action, another workshop or leadership playbook may not be enough.</p>
          <p>Janet works with senior leaders and their teams to challenge outdated assumptions, strengthen collaboration, and develop new ways of thinking and working together.</p>
          <p>The focus isn't simply on improving individual performance. It's on building the capabilities, culture, and collective thinking that help organizations evolve.</p>
        </div>
        <FitList title="This approach is designed for organizations seeking to:" items={[
          "Move beyond reactive decision-making.",
          "Strengthen collaboration across functions and teams.",
          "Navigate complexity and organizational change.",
          "Develop greater collective leadership capability.",
          "Create meaningful, lasting organizational transformation.",
        ]} />
        <p className="work-closing">Don't just prepare your team for change. Develop their capacity to create it.</p>
        <Button variant="editorial" onClick={openContact}>Explore Team Transformation <ArrowUpRight /></Button></div>
      </div></section>

      <section className="final-cta"><div className="page-width final-inner"><div><h2>Not Sure Where to Begin?</h2><p>Every leader, team, and organization has a different starting point.</p><p>Sometimes the greatest opportunity is personal. Sometimes it's collective. Often, the two are deeply connected.</p><p>Let's explore where you are, what you're seeking to create, and which approach might be right for you.</p></div><div className="work-conversation"><Button variant="editorial" onClick={openContact}>Let's Talk <ArrowUpRight /></Button><p>A personal conversation with Janet Macaluso.</p></div></div></section>
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent className="booking-dialog"><DialogTitle>{dialog === "resources" ? "Insights & Resources" : dialog === "interest" ? "Being & Becoming™" : "Let's start a conversation."}</DialogTitle><DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : dialog === "interest" ? "The leadership community is taking shape. Interest-list registration will be available soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}