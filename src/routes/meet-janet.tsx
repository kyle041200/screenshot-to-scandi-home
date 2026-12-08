import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Briefcase, Building2, Camera, Globe2, GraduationCap, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import billReed from "@/assets/bill-reed.webp.asset.json";
import bookCover from "@/assets/book-cover.png.asset.json";
import janet from "@/assets/janet.asset.json";
import janetCity from "@/assets/janet-city.jpg.asset.json";
import janetPortrait from "@/assets/janet-portrait.jpg.asset.json";

export const Route = createFileRoute("/meet-janet")({
  head: () => ({ meta: [
    { title: "Meet Janet Macaluso | Learning2LEAD" },
    { name: "description", content: "Meet Janet Macaluso, Ed.M., MSOD, CPC—executive coach, educator, and founder of Learning2LEAD. Nearly three decades developing leaders and organizations." },
    { property: "og:title", content: "Meet Janet Macaluso | Learning2LEAD" },
    { property: "og:description", content: "Executive. Educator. Coach. Lifelong Learner. Challenger of Business as Usual." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MeetJanet,
});

const education = [
  { school: "Harvard University", detail: "Master of Education, Harvard Graduate School of Education" },
  { school: "Pepperdine University", detail: "Master of Science in Organization Development" },
  { school: "University of Southern California", detail: "Advanced Certificate in Organization Design" },
];

const credentials = [
  "Certified Professional Coach — Institute for Professional Excellence in Coaching (iPEC)",
  "Certified High-Performance Habits Coach",
  "Certified Tiny Habits Coach",
  "Certified Navigating Transitions Coach",
  "Certified Immunity to Change Facilitator",
  "Certified Search Inside Yourself Facilitator",
  "Certified HeartMath Coach and Facilitator",
  "Certified Energy Leadership Master Practitioner",
  "Certified Professional Retirement Coach",
];

const recognition = [
  "27 years of corporate experience across leadership, learning, talent, and organization development",
  "Former executive responsible for leadership development, learning, and organizational functions",
  "Experience developing leaders and teams in global organizations",
  "Recognized among BRAINZ Magazine's Top 500 Global Influential Leaders in 2021 and 2022",
];

function MeetJanet() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");
  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="meet-janet-page">
      <section aria-labelledby="meet-title">
        <div className="work-hero meet-hero">
          <img src={janet.url} alt="Janet Macaluso, founder of Learning2LEAD" fetchPriority="high" />
          <div className="page-width work-hero-content">
            <h1 id="meet-title">Hi, I'm Janet Macaluso.</h1>
            <p className="work-subtitle">Executive. Educator. Coach. Lifelong Learner. Challenger of Business as Usual.</p>
          </div>
        </div>
        <div className="page-width meet-intro">
          <figure className="meet-intro-photo meet-photo-placeholder" aria-label="Placeholder for headshot of Janet">
            <Camera aria-hidden="true" strokeWidth={1.3} />
            <figcaption><span>Photo placeholder</span>Headshot of Janet for the biography</figcaption>
          </figure>
          <div className="meet-intro-copy">
          <div className="meet-intro-lead">
            <p>I've spent much of my life exploring one question:</p>
            <p className="meet-question">What does it really take for people—and the organizations they lead—to grow and transform?</p>
          </div>
          <div className="prose">
            <p>For nearly three decades, I worked inside global organizations, developing leaders, designing learning experiences, and helping teams and businesses evolve.</p>
            <p>I've learned from remarkable thinkers, worked alongside accomplished executives, and experienced firsthand both the possibilities and limitations of traditional leadership development.</p>
            <p>And somewhere along the way, I began questioning much of what I'd been taught.</p>
            <p>That curiosity changed the direction of my work.</p>
            <p>Today, through Learning2LEAD, I help ambitious leaders, teams, and change-makers develop the capabilities to think differently, lead intentionally, and create meaningful change.</p>
            <p className="approach-emphasis">Because I believe our greatest potential isn't simply in becoming better at what we already do. It's in discovering what else we can become.</p>
          </div>
          </div>
        </div>

        <details className="meet-story-details">
          <summary className="page-width meet-read-more-bar">
            <span className="meet-read-more">
              <span className="meet-read-more-closed">Read More</span>
              <span className="meet-read-more-open">Read Less</span>
              <svg className="meet-read-more-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </summary>
          <div className="meet-story-panel" id="meet-story-panel" aria-labelledby="story-title"><div className="page-width meet-story-inner">
        <div className="meet-story-heading">
          <h2 id="story-title">After Decades Developing Leaders, I Started Asking Different Questions.</h2>
          <figure className="meet-photo-placeholder" aria-label="Placeholder for candid photograph of Janet">
            <Camera aria-hidden="true" strokeWidth={1.3} />
            <figcaption><span>Photo placeholder</span>Candid photograph of Janet in a working or conversational setting</figcaption>
          </figure>
        </div>
        <div className="prose">
          <p>I spent 27 years working within global organizations in leadership, learning, talent, and organization development.</p>
          <p>I believed in the importance of investing in people. I still do.</p>
          <p>I also invested heavily in the approaches our profession considered best practices: leadership assessments, certifications, competency models, development programs, and expert-led solutions.</p>
          <p>Many were useful. Some produced meaningful results.</p>
          <p>But over time, I began noticing something that troubled me.</p>
          <p className="approach-emphasis">We were giving people more information, more tools, and more training. Yet lasting transformation often remained elusive.</p>
          <p>Leaders would attend workshops, gain valuable insights, and return to organizations where familiar patterns quickly took hold again.</p>
          <p>Teams would solve one problem, only to encounter another version of the same challenge.</p>
          <p>And despite our best intentions, we often continued applying approaches developed for a world that no longer existed.</p>
          <p>I began to wonder:</p>
          <div className="meet-wonderings">
            <p>What if we were focusing too much on teaching people what to do, and not enough on developing how they think?</p>
            <p>What if leadership development needed to move beyond the individual and include the larger systems they influence?</p>
            <p>And what if the most valuable thing a coach could do wasn't to provide answers, but to help people develop their own capacity to discover them?</p>
          </div>
          <p>Those questions led me to study regenerative development, living systems, ontological coaching, and deeper approaches to human and organizational development.</p>
          <p>They also changed how I understood my own role.</p>
          <p>After leaving corporate life, I founded Learning2LEAD to bring this different approach to leaders who are ready to challenge conventional thinking and create something more meaningful.</p>
          <p className="approach-emphasis">I didn't leave behind everything I'd learned. I began learning—and unlearning—in a different way.</p>
        </div>
          </div></div>
        </details>
      </section>

      <section className="section meet-philosophy" aria-labelledby="philosophy-title"><div className="page-width">
        <h2 id="philosophy-title" className="meet-philosophy-title">We Develop Ourselves on Behalf of Something Greater.</h2>
        <div className="meet-philosophy-grid">
          <figure className="meet-philosophy-visual">
            <img src={janetPortrait.url} alt="Janet Macaluso, founder of Learning2LEAD" loading="lazy" />
            <figcaption className="meet-philosophy-panel">Developing capacity rather than dependency.</figcaption>
          </figure>
          <div className="meet-philosophy-copy">
            <div className="prose meet-philosophy-group">
              <p>I've come to believe that leadership development is about far more than improving individual performance.</p>
            </div>
            <p className="meet-philosophy-statement">We don't lead in isolation.</p>
            <div className="prose meet-philosophy-group">
              <p>We lead people, influence organizations, serve customers, shape communities, and contribute to systems much larger than ourselves.</p>
              <p>That means our own development and the development of those systems are deeply connected.</p>
              <p>I call this <strong className="meet-philosophy-highlight">Self AND Systems development</strong>.</p>
            </div>
            <div className="prose meet-philosophy-group">
              <p>Instead of starting only with what you need to improve about yourself, we explore what the people and systems you serve are seeking to become—and how your leadership must develop to support that future.</p>
              <p>This is the heart of my regenerative approach.</p>
            </div>
            <div className="prose meet-philosophy-group">
              <p>It's also why I believe in developing capacity rather than dependency.</p>
              <p>I don't want to be the person who always has the answer.</p>
              <p>I want to help you develop the discernment, courage, awareness, and capabilities to discover possibilities you couldn't previously see.</p>
            </div>
          </div>
        </div>
        <div className="meet-philosophy-closing">
          <blockquote>The most meaningful measure of our work isn't how much you need me. It's what becomes possible because of the capabilities you've developed.</blockquote>
          <div className="meet-action"><Button variant="text" asChild><Link to="/my-approach">Explore My Approach <ArrowRight /></Link></Button></div>
        </div>
      </div></section>

      <section className="section meet-credentials" aria-labelledby="credentials-title"><div className="page-width">
        <div className="meet-credentials-header">
          <h2 id="credentials-title">Decades of Experience. A Lifetime of Learning.</h2>
          <div className="prose">
            <p>My approach brings together extensive experience in corporate leadership and organizational development with advanced education, professional certifications, and years of continued study.</p>
            <p>I've worked with leaders across industries and geographies, supporting their personal development, organizational ambitions, and capacity to navigate complex challenges.</p>
            <p>My work has included senior executives, leadership teams, HR and organizational development professionals, entrepreneurs, and other change-makers.</p>
          </div>
        </div>
        <ul className="meet-stats" aria-label="Highlights">
          <li><Briefcase aria-hidden="true" strokeWidth={1.4} /><strong>27 years</strong><span>of corporate experience across leadership, learning, talent, and organization development</span></li>
          <li><BadgeCheck aria-hidden="true" strokeWidth={1.4} /><strong>9 certifications</strong><span>in professional coaching and development</span></li>
          <li><Award aria-hidden="true" strokeWidth={1.4} /><strong>Top 500</strong><span>BRAINZ Magazine's Global Influential Leaders in 2021 and 2022</span></li>
        </ul>
        <div className="meet-cred-block">
          <h3>Education</h3>
          <ul className="meet-edu-grid">{education.map(item => <li key={item.school}><GraduationCap aria-hidden="true" strokeWidth={1.4} /><strong>{item.school}</strong><span>{item.detail}</span></li>)}</ul>
        </div>
        <div className="meet-cred-block">
          <h3>Professional Coaching &amp; Development Credentials</h3>
          <ul className="meet-cert-grid">{credentials.map(item => <li key={item}><BadgeCheck aria-hidden="true" strokeWidth={1.5} /><span>{item}</span></li>)}</ul>
        </div>
        <div className="meet-cred-block">
          <h3>Recognition &amp; Experience</h3>
          <ul className="meet-recog-list">
            <li><Briefcase aria-hidden="true" strokeWidth={1.4} />{recognition[0]}</li>
            <li><Building2 aria-hidden="true" strokeWidth={1.4} />{recognition[1]}</li>
            <li><Globe2 aria-hidden="true" strokeWidth={1.4} />{recognition[2]}</li>
            <li><Award aria-hidden="true" strokeWidth={1.4} />{recognition[3]}</li>
          </ul>
        </div>
        <div className="meet-continuing">
          <img src={janetCity.url} alt="Janet Macaluso overlooking a city skyline" loading="lazy" />
          <div>
            <Sprout className="meet-continuing-icon" aria-hidden="true" strokeWidth={1.4} />
            <h3>Continuing My Own Development</h3>
            <div className="prose">
              <p>One of the most meaningful chapters in my learning journey has been my work within the regenerative development community associated with Carol Sanford.</p>
              <p>Over several years, I immersed myself in approaches that challenged conventional thinking about leadership, organizations, and how living systems develop.</p>
              <p>That experience continues to shape how I work today. Because no matter how much experience we accumulate, <strong>I believe our own development should never stop.</strong></p>
            </div>
          </div>
        </div>
      </div></section>

      <section className="section meet-book" aria-labelledby="meet-book-title"><div className="page-width meet-book-layout">
        <img className="meet-book-cover" src={bookCover.url} alt="Beyond Business as Usual by Janet Macaluso" />
        <div className="meet-book-copy">
          <h2 id="meet-book-title">I Wrote the Book I Wish I'd Had Earlier in My Career.</h2>
          <div className="prose">
            <p>After decades inside the world of leadership and organizational development, I wanted to challenge some of the assumptions that had shaped my own professional thinking.</p>
            <p>That became <em>Beyond Business As Usual: 5 Myths Stalling Team Growth—and How Regenerative Leadership Builds Capacity, Not Dependency.</em></p>
            <p>In the book, I explore five persistent myths that can keep leaders and organizations stuck in familiar patterns. I challenge the idea that information automatically creates transformation, that changing behaviors alone is enough, or that traditional training necessarily produces deeper development.</p>
            <p>More importantly, I introduce a different way of thinking about how people and organizations grow. The book isn't intended to provide another leadership playbook.</p>
            <p className="approach-emphasis">It's an invitation to question the playbook itself.</p>
            <p>For leaders ready to challenge business as usual, I hope it opens the door to new possibilities.</p>
          </div>
          <Button variant="editorial" asChild><Link to="/the-book">Explore the Book <ArrowUpRight /></Link></Button>
        </div>
      </div></section>

      <section className="section meet-bill" aria-labelledby="bill-title"><div className="page-width">
        <h2 id="bill-title">Inspired by Leaders Who Challenge Business as Usual.</h2>
        <div className="meet-bill-layout">
          <img className="meet-bill-photo" src={billReed.url} alt="Bill Reed, pioneer in regenerative development and living-systems thinking" loading="lazy" />
          <div className="meet-bill-copy">
            <h3>Meet Bill Reed</h3>
            <p className="meet-bill-role">A pioneer in regenerative development and living-systems thinking.</p>
            <div className="prose">
              <p>Bill Reed is an internationally recognized leader in regenerative development, integrative systems design, and sustainability.</p>
              <p>As a principal of Regenesis Group and The Place Fund, Bill has helped advance approaches that connect human activity with the health and evolution of living systems.</p>
              <p>He is also a founding board member of the U.S. Green Building Council and helped develop the LEED Green Building Rating System.</p>
              <p>His work reflects an important principle at the heart of Learning2LEAD: meaningful transformation begins when we look beyond isolated problems and understand the larger systems we're part of.</p>
            </div>
          </div>
        </div>
      </div></section>

      <section className="final-cta"><div className="page-width final-inner">
        <div>
          <h2>Let's Explore What's Possible.</h2>
          <p>I've had the privilege of working with accomplished leaders navigating remarkable transitions, ambitious organizational changes, and deeply personal questions about what comes next.</p>
          <p>One thing I've learned is that meaningful development doesn't begin with having all the answers. It begins with curiosity, a willingness to challenge assumptions, and the courage to see things differently.</p>
          <p>Whether you're navigating your next chapter, developing your leadership team, or exploring how to create greater impact, I'd welcome a conversation.</p>
          <p className="approach-final-statement">Let's see what we might discover together.</p>
          <p className="meet-signature"><em>Janet Macaluso, Ed.M., MSOD, CPC</em><span>Founder, Learning2LEAD</span></p>
        </div>
        <div className="work-conversation"><Button variant="editorial" onClick={openContact}>Let's Talk <ArrowUpRight /></Button><p>A personal conversation with Janet Macaluso.</p></div>
      </div></section>
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent className="booking-dialog"><DialogTitle>{dialog === "resources" ? "Insights & Resources" : "Let's start a conversation."}</DialogTitle><DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}