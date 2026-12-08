import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Compass, Eye, GitBranch, Leaf, MessageCircle, MessagesSquare, Network, Sprout, Trees, Users, Waypoints, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import bookCover from "@/assets/book-cover.png.asset.json";
import janet from "@/assets/janet.asset.json";
import janetCity from "@/assets/janet-city.jpg.asset.json";
import selfSystemsModel from "@/assets/self-and-systems-model.png.asset.json";
import differentDirection from "@/assets/different-direction.png.asset.json";

export const Route = createFileRoute("/my-approach")({
  head: () => ({ meta: [
    { title: "My Approach | Learning2LEAD" },
    { name: "description", content: "Discover Janet Macaluso’s DevelopmentALL™ approach to regenerative leadership. Build capacity, not dependency, through Self AND Systems development." },
    { property: "og:title", content: "My Approach | Learning2LEAD" },
    { property: "og:description", content: "A different way to develop leaders. Modern science, ancient wisdom, and new possibilities for meaningful, lasting change." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: janet.url },
    { name: "twitter:image", content: janet.url },
  ] }),
  component: MyApproach,
});

const disciplines = [
  { title: "Regenerative Leadership", icon: Leaf, promise: "Move beyond maintaining what exists.", paragraphs: [
    "Regenerative leadership challenges us to think beyond incremental improvements and familiar ways of working.",
    "Instead of asking only how to fix today's problems, we explore the potential of the people, organizations, and systems we serve—and how our leadership can contribute to their continuing development.",
  ] },
  { title: "Systems Thinking", icon: Network, promise: "See the whole, not just the parts.", paragraphs: [
    "Complex challenges rarely exist in isolation.",
    "Through systemic thinking frameworks, we explore patterns, relationships, assumptions, and interdependencies that conventional problem-solving may overlook.",
    "The goal is to develop a broader perspective and make more thoughtful decisions within complex environments.",
  ] },
  { title: "Ontological Coaching", icon: Waypoints, promise: "Transform the way you show up as a leader.", paragraphs: [
    "Leadership is shaped by more than what we know.",
    "Our thinking, language, emotions, moods, and physical presence influence how we experience challenges and respond to others.",
    "Ontological coaching helps bring awareness to these often-automatic patterns so we can develop more intentional ways of thinking, communicating, and leading.",
  ] },
  { title: "Re:Source Coaching & Socratic Inquiry", icon: MessageCircle, promise: "Discover your own wisdom.", paragraphs: [
    "Rather than offering prescribed solutions, I use thoughtful questions and structured dialogue to help leaders examine assumptions, challenge certainty, and discover new possibilities.",
    "Re:Source Coaching returns the source of insight and responsibility to the client.",
    "The objective is deeper discernment, independent judgment, and greater ownership of the development process.",
  ] },
  { title: "Adult Development & Meaningful Change", icon: GitBranch, promise: "Go beyond learning new skills.", paragraphs: [
    "Learning something new isn't necessarily the same as developing the capacity to think differently.",
    "Drawing on adult development theory, developmental reflection, and organization development, we explore how leaders can evolve beyond familiar patterns and expand their ability to navigate complexity.",
    "This takes practice, reflection, and the willingness to learn—and unlearn.",
  ] },
  { title: "Regenerative Development & Living Systems", icon: Trees, promise: "Contribute to the health of the whole.", paragraphs: [
    "Regenerative development asks a different question than conventional improvement: not how do we do less harm, but how do we contribute to the health and evolution of the living systems we're part of?",
    "Drawing on living-systems thinking and the work of those who have shaped this field, we explore the place, purpose, and potential of the systems you influence—what they are becoming, and what they need from your leadership.",
    "It is a reminder that meaningful transformation begins when we look beyond isolated problems and understand the larger systems we're part of.",
  ] },
];

const possibilities = [
  { title: "See What Others Miss", icon: Eye, description: "Recognize hidden patterns, challenge assumptions, and uncover new opportunities." },
  { title: "Lead Through Complexity", icon: Compass, description: "Develop greater discernment, adaptability, and clarity when facing uncertainty." },
  { title: "Move Beyond Reactivity", icon: Wind, description: "Recognize automatic habits and develop more intentional ways of responding." },
  { title: "Navigate Difficult Conversations", icon: MessagesSquare, description: "Strengthen your awareness of language, commitments, emotions, and interpersonal dynamics." },
  { title: "Develop Collective Capability", icon: Users, description: "Help teams think more systemically, collaborate across boundaries, and take greater ownership." },
  { title: "Create More Meaningful Impact", icon: Sprout, description: "Align personal development with the needs and potential of the people, organizations, and systems you serve." },
];

function MyApproach() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");
  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="my-approach-page">
      <section aria-labelledby="approach-title">
        <div className="work-hero approach-hero">
          <img src={janet.url} alt="Janet Macaluso, founder of Learning2LEAD" fetchPriority="high" />
          <div className="page-width work-hero-content">
            <h1 id="approach-title">A Different Way to Develop Leaders.</h1>
            <p className="work-subtitle">Because tomorrow's challenges won't be solved by yesterday's thinking.</p>
          </div>
        </div>
        <div className="page-width approach-introduction">
          <div className="prose">
            <p>The world is changing. Our organizations are becoming more complex. And the leadership practices that brought us this far aren't always the ones that will take us forward.</p>
            <p>Yet much of traditional leadership development still relies on familiar formulas: more training, more tools, more best practices, and more advice from experts.</p>
            <p className="approach-emphasis">What if real transformation requires something deeper?</p>
          </div>
          <div className="prose">
            <p>At Learning2LEAD, I take a regenerative approach to leadership development—one that challenges conventional thinking and develops the capabilities to create meaningful, lasting change.</p>
            <p>Not simply changing what you do.</p>
            <p className="approach-emphasis">Changing how you think, how you lead, and what's possible.</p>
          </div>
        </div>
        <div className="approach-city-band">
          <img src={janetCity.url} alt="Janet Macaluso overlooking a city from a rooftop terrace" />
        </div>
      </section>

      <section className="section approach-philosophy" aria-labelledby="capacity-title"><div className="page-width approach-editorial-layout">
        <div><h2 id="capacity-title">Build Capacity.<br /><span className="text-primary">Not Dependency.</span></h2><p className="approach-deck">The goal isn't to give you better answers. It's to develop your ability to discover them.</p></div>
        <div className="prose">
          <p>Traditional coaching and consulting often position the expert as the source of solutions.</p>
          <p>But even the best advice has limitations. What worked in one organization, at one moment, may not work in another.</p>
          <p>And when the expert leaves, what remains?</p>
          <p>My approach begins with a different belief: <strong>the most valuable development happens when leaders strengthen their own capacity for critical thinking, discernment, creativity, and meaningful action.</strong></p>
          <p>Rather than handing you a prescribed playbook, I create the conditions for deeper inquiry, reflection, and discovery.</p>
          <p>Together, we challenge assumptions, uncover hidden patterns, and develop new ways of responding to the challenges that matter most.</p>
          <p>The goal isn't to become dependent on a coach.</p>
          <p className="approach-emphasis">It's to become increasingly capable of leading without one.</p>
        </div>
      </div></section>

      <section className="section approach-systems" aria-labelledby="systems-title"><div className="page-width approach-editorial-layout">
        <div><h2 id="systems-title">Develop Yourself.<br />Transform Your Systems.</h2><p className="approach-deck">Because leadership never happens in isolation.</p>
          <img className="approach-systems-diagram" src={selfSystemsModel.url} alt="DevelopmentALL model: the leader at the center, connected to organization, team, customers, systems, stakeholders, and community" />
        </div>
        <div className="prose">
          <p>Every leader operates within a larger system—an organization, a team, a community, or an ecosystem of relationships.</p>
          <p>And those systems influence how we think, decide, collaborate, and act.</p>
          <p>That's why I don't believe individual development and organizational transformation should be treated as separate pursuits.</p>
          <p className="approach-emphasis">We develop ourselves on behalf of something greater than ourselves.</p>
          <p>At Learning2LEAD, we begin by looking beyond individual performance to understand the people, customers, stakeholders, and systems your leadership serves.</p>
          <p>Then we explore what you—and those around you—must develop to create the future you're seeking.</p>
          <p>This is what I call <strong>Self AND Systems development.</strong></p>
          <p>When leaders evolve their thinking, they can begin to transform how their teams collaborate, how decisions are made, and how organizations create value.</p>
          <p>And as systems evolve, they create new opportunities for people to grow.</p>
          <p className="approach-emphasis">The development of the leader and the development of the organization become one interconnected process.</p>
        </div>
      </div></section>

      <section className="section approach-methodology" aria-labelledby="methodology-title"><div className="page-width">
        <div className="approach-editorial-layout approach-methodology-intro"><h2 id="methodology-title">Modern Science.<br />Ancient Wisdom.<br />New Possibilities.</h2><div className="prose"><p>My DevelopmentALL™ approach brings together decades of experience in executive leadership, organization development, coaching, and regenerative practices.</p><p>It draws on several complementary disciplines to help leaders move beyond acquiring information toward developing deeper capabilities.</p></div></div>
        <div className="approach-disciplines">{disciplines.map(discipline => <article className="approach-discipline" key={discipline.title}>
          <div className="approach-discipline-heading"><span className="approach-discipline-icon"><discipline.icon aria-hidden="true" strokeWidth={1.3} /></span><h3>{discipline.title}</h3></div>
          <div className="prose"><p className="approach-emphasis">{discipline.promise}</p>{discipline.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </article>)}</div>
        <p className="approach-summary">Together, these approaches form a developmental process grounded in real challenges, not hypothetical exercises.</p>
      </div></section>

      <section className="section approach-possibilities" aria-labelledby="possibilities-title"><div className="page-width">
        <div className="approach-editorial-layout"><h2 id="possibilities-title">What Becomes Possible When You Think Differently?</h2><div className="prose"><p>The value of development isn't measured by how many frameworks you learn.</p><p>It's reflected in how your capabilities evolve and what becomes possible through your leadership.</p><p>Our work is designed to help you:</p></div></div>
        <div className="approach-outcomes">{possibilities.map(possibility => <article key={possibility.title}><h3><possibility.icon aria-hidden="true" strokeWidth={1.4} />{possibility.title}</h3><p className="prose">{possibility.description}</p></article>)}</div>
        <img className="approach-direction" src={differentDirection.url} alt="Different Direction" width={566} height={52} />
        <p className="approach-summary">Not simply becoming a better version of who you were—but developing the capacity to become who your next chapter requires.</p>
      </div></section>

      <section className="section approach-book" aria-labelledby="approach-book-title"><div className="page-width">
        <h2 id="approach-book-title">What If Everything We Thought We Knew About Leadership Development Deserves Another Look?</h2>
        <p className="prose approach-book-intro">After decades working inside global organizations, I began questioning the conventional approaches I had spent much of my career practicing.</p>
        <div className="approach-book-questions">
          <p>Why do so many leadership initiatives produce valuable insights, yet struggle to create lasting change?</p>
          <p>Why do organizations continue relying on familiar practices even as the world around them changes?</p>
          <p>And what would become possible if we developed people and their systems together?</p>
        </div>
        <div className="approach-book-invitation">
          <div className="prose">
          <p>Those questions helped shape my regenerative approach—and inspired my book, <em>Beyond Business As Usual</em>.</p>
          <p>In it, I challenge five persistent myths about leadership and development, including the belief that information creates transformation and that training alone produces meaningful development.</p>
          <p>The book is an invitation to rethink familiar assumptions and explore what it takes to build lasting capability.</p>
          </div>
          <img className="approach-book-cover" src={bookCover.url} alt="Beyond Business as Usual by Janet Macaluso" />

          <div className="approach-book-closing">
            <p>Because the future of leadership isn't about knowing more of the same. It's about developing the capacity to create something new.</p>
            <Button variant="editorial" asChild><Link to="/the-book">Explore the Book <ArrowUpRight /></Link></Button>
          </div>
        </div>
      </div></section>

      <section className="final-cta"><div className="page-width final-inner"><div><h2>Ready to Go Beyond Business as Usual?</h2><p>You don't need another formula for becoming a better leader.</p><p>You need the space, challenge, and developmental partnership to explore what's possible for yourself, your people, and the systems you influence.</p><p>Whether you're navigating a leadership transition, seeking to deepen your capabilities, or working to transform your organization, I'd welcome the opportunity to explore what comes next.</p><p className="approach-final-statement">Let's discover what you're capable of becoming—and creating.</p></div><div className="work-conversation"><Button variant="editorial" onClick={openContact}>Let's Talk <ArrowUpRight /></Button><p>A personal conversation with Janet Macaluso.</p></div></div></section>
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent className="booking-dialog"><DialogTitle>{dialog === "resources" ? "Insights & Resources" : "Let's start a conversation."}</DialogTitle><DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}