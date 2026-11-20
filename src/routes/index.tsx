import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, UserRound, UsersRound, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Brand, SiteHeader, goToSection } from "@/components/site-header";
import janet from "@/assets/janet.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Learning2LEAD | Leadership Beyond Business as Usual" },
    { name: "description", content: "Develop the leader. Transform the organization. Executive coaching and regenerative leadership development with Janet Macaluso for ambitious leaders and teams." },
    { property: "og:title", content: "Learning2LEAD | Leadership Beyond Business as Usual" },
    { property: "og:description", content: "Executive coaching and regenerative leadership development with Janet Macaluso. Build capacity, not dependency." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const offerings = [
  { id: "executive", name: "Executive Coaching", program: "Best Future Self Now™", promise: "Become the leader your next chapter demands.", description: "Personalized development for senior executives seeking greater clarity, influence, and impact.", action: "Explore Executive Coaching", icon: UserRound },
  { id: "community", name: "Leadership Community", program: "Being & Becoming™", promise: "Grow beyond what you thought possible. Together.", description: "A community of ambitious leaders and change-makers exploring new ways to think, lead, and evolve.", action: "Join the Interest List", icon: UsersRound },
  { id: "transformation", name: "Organizational Transformation", program: "Business & Beyond™", promise: "Transform how your team thinks, collaborates, and creates results.", description: "Develop the collective capabilities needed to navigate change and achieve ambitious goals.", action: "Explore Team Transformation", icon: Network },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-number"><span>{number}</span>{children}</div>;
}

function Index() {
  const [contact, setContact] = useState(false);
  const [interest, setInterest] = useState(false);
  const [resources, setResources] = useState(false);
  const openContact = () => { setInterest(false); setResources(false); setContact(true); };
  const openResources = () => { setResources(true); setInterest(false); setContact(true); };
  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="page-width hero-content">
          <div className="eyebrow">Executive coaching · Regenerative leadership</div>
          <h1 id="hero-title">Leadership<br />Beyond Business<br /><em>as Usual.</em></h1>
          <p className="hero-subtitle">Develop the leader. Transform the organization.</p>
          <p className="hero-description">Executive coaching and regenerative leadership development for ambitious leaders and teams ready to navigate complexity, challenge conventional thinking, and create lasting impact.</p>
          <div className="hero-actions"><Button variant="editorial" onClick={openContact}>Let's Talk <ArrowUpRight /></Button><Button variant="text" onClick={() => goToSection("approach")}>Explore My Approach <ArrowRight /></Button></div>
          <div className="hero-bottom"><ArrowDown /> A different way to think. A different way to lead.</div>
        </div>
        <img className="hero-photo" src={janet.url} alt="Janet Macaluso, founder of Learning2LEAD" fetchPriority="high" />
        <div className="hero-photo-caption"><strong>Janet Macaluso</strong>Founder, Learning2LEAD</div>
      </section>

      <section className="section challenge" id="challenge"><div className="page-width challenge-layout">
        <div><SectionLabel number="01">The challenge</SectionLabel><h2>The World Has Changed.<br />Has the Way We Lead?</h2></div>
        <div className="prose challenge-copy"><p>Yesterday's leadership playbooks weren't designed for today's complexity.</p><p>When teams operate in silos, react instead of anticipate, or struggle to turn ambition into action, more training isn't always the answer.</p><strong>Sometimes, what got you here won't get you where you're going.</strong></div>
      </div></section>

      <section className="section" id="work"><div className="page-width">
        <SectionLabel number="02">Ways to work together</SectionLabel>
        <div className="services-title"><h2>Your Leadership. Your Team.<br />Your Next Chapter.</h2><span className="small-note">Three pathways. Lasting possibilities.</span></div>
        <div className="service-grid">{offerings.map((service, i) => <article className="service-card" id={service.id} key={service.id}>
          <div className="service-top"><service.icon className="service-icon" strokeWidth={1.2} /><span>0{i + 1}</span></div>
          <h3>{service.name}</h3><p className="program">{service.program}</p><p className="service-promise">{service.promise}</p><p className="service-description">{service.description}</p>
          <Button variant="text" onClick={() => { setResources(false); setInterest(service.id === "community"); setContact(true); }}>{service.action}<ArrowUpRight /></Button>
        </article>)}</div>
      </div></section>

      <section className="section approach" id="approach"><div className="page-width approach-layout">
        <div><SectionLabel number="03">The Learning2LEAD difference</SectionLabel><h2>Build Capacity.<br /><span>Not Dependency.</span></h2>
          <div className="capacity-visual" aria-label="Self and systems"><div className="capacity-symbol" aria-hidden="true"><i /><i /><i /><i /></div><span>Self</span><span className="connector" /><span>AND</span><span className="connector" /><span>Systems</span></div>
        </div>
        <div className="prose approach-copy"><p>Traditional leadership development often focuses on providing more information, tools, and answers.</p><p>Learning2LEAD takes a different approach.</p><p>By developing both the leader and the systems they influence, Janet helps build the thinking, judgment, and capabilities needed to create lasting change.</p><p className="approach-statement">Because transformation isn't something someone does for you. It's something you develop the capacity to create.</p><Button variant="text" onClick={() => goToSection("janet")}>Discover My Approach <ArrowRight /></Button></div>
      </div></section>

      <section className="section" id="janet"><div className="page-width">
        <div className="janet-layout"><div className="janet-photo-wrap"><img className="janet-photo" src={janet.url} alt="Janet Macaluso smiling" loading="lazy" /><div className="photo-label"><span>Janet Macaluso</span>A different perspective on leadership.</div></div>
          <div className="janet-copy"><SectionLabel number="04">Meet Janet</SectionLabel><h2>Meet Janet Macaluso.</h2><p className="janet-role">Executive. Educator. Coach.<br />Challenger of Business as Usual.</p><div className="prose"><p>With decades of experience developing global executives and leadership teams, Janet combines deep organizational expertise with a distinctive regenerative approach to leadership development.</p><p>Her background includes Harvard, Pepperdine, and extensive experience in corporate leadership and organizational development.</p></div><Button variant="text" asChild><a href="https://learning2lead.com/meetjanet" target="_blank" rel="noreferrer">Meet Janet <ArrowUpRight /></a></Button></div>
        </div>
        <div className="testimonials"><h3 className="testimonials-label">What Leaders Are Saying</h3><div className="quote-grid">
          <blockquote><span className="quote-mark" aria-hidden="true">“</span><p>Janet is one of the few people who can tie together cutting-edge methods and make them so practical.</p><cite>— Cindy Reiss-Clark, Senior Executive</cite></blockquote>
          <blockquote><span className="quote-mark" aria-hidden="true">“</span><p>She challenged my thinking and motivated me to consider an even higher level of impact.</p><cite>— Sam Cimitan, Ph.D., CEO</cite></blockquote>
        </div></div>
      </div></section>

      <section className="final-cta" id="conversation"><div className="page-width final-inner"><div><h2>Ready to Lead Beyond<br />Business as Usual?</h2><p>Whether you're navigating your next chapter or working to transform your leadership team, meaningful change starts with a conversation.</p></div><Button variant="editorial" onClick={openContact}>Let's Talk <ArrowUpRight /></Button></div></section>
    </main>
    <footer className="site-footer"><div className="page-width"><div className="footer-top"><Brand /><nav className="footer-links" aria-label="Footer navigation"><Button variant="nav" onClick={() => goToSection("work")}>Work With Me</Button><Button variant="nav" onClick={() => goToSection("approach")}>My Approach</Button><Button variant="nav" onClick={() => goToSection("janet")}>Meet Janet</Button><Button variant="nav" onClick={openResources}>Insights & Resources</Button><Button variant="nav" asChild><a href="https://learning2lead.com/beyondbusinessasusual" target="_blank" rel="noreferrer">The Book</a></Button><Button variant="nav" onClick={openContact}>Contact <ArrowUpRight /></Button></nav></div><div className="footer-bottom"><span>© 2026 Learning2LEAD. All rights reserved.</span><span>Leadership Beyond Business as Usual.</span></div></div></footer>
    <Dialog open={contact} onOpenChange={setContact}><DialogContent className="booking-dialog"><DialogTitle>{resources ? "Insights & Resources" : interest ? "Being & Becoming™" : "Let's start a conversation."}</DialogTitle><DialogDescription>{resources ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : interest ? "The leadership community is taking shape. Interest-list registration will be available soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}
