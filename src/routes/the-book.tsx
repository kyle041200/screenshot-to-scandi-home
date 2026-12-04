import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { goToSection, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import bookCover from "@/assets/book-cover.png.asset.json";
import janetPortrait from "@/assets/janet-book-portrait.jpg.asset.json";

export const Route = createFileRoute("/the-book")({
  head: () => ({ meta: [
    { title: "Beyond Business As Usual | Learning2LEAD" },
    { name: "description", content: "Explore Beyond Business As Usual by Janet Macaluso: five myths stalling team growth and how regenerative leadership builds capacity, not dependency." },
    { property: "og:title", content: "Beyond Business As Usual | Learning2LEAD" },
    { property: "og:description", content: "Build capacity, not dependency. Discover a regenerative approach to developing yourself and the systems you lead." },
    { property: "og:type", content: "book" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TheBook,
});

const AMAZON_URL = "https://www.amazon.com/dp/B0H4XBHW7Q";

const testimonials = [
  {
    quote: "Janet is one of the few people who can tie together cutting-edge methods and make them so practical.",
    name: "Cindy Reiss-Clark",
    role: "Driving Strategic Transformation and Business Growth · Building High-Performing Teams and Growing Talent · Curating Culture · C-Suite Leader · Board Member",
  },
  {
    quote: "I came to Janet Macaluso’s book expecting a familiar view and found instead that her perspective sharpened something in my own thinking I hadn’t quite seen that clearly before. Her book is an unusually accessible entry point into regenerative leadership, one that opens the door Carol Sanford built and invites you through it. What lives on the other side is not a framework to master but a way of evolving, and that work is longer, stranger, and more rewarding than any book can hold.",
    name: "Bill Reed",
    role: "Principal at Regenesis Group · Managing Director at The Place Fund",
  },
  {
    quote: "About halfway through this book, Janet shares a line from Buckminster Fuller I’ve kept on my desk for years: “build a new model that makes the existing model obsolete.” For leaders tired of business as usual and initiatives that quietly revert to the old way, her work is a breath of fresh air and a practical way forward. These practices help me as I lead the Conscious Leadership Guild, and I believe they can create durable shifts in how we lead and develop.",
    name: "Craig Souza",
    role: "President, Conscious Leadership Guild",
  },
  {
    quote: "For nearly three decades I’ve held that real change in leaders happens in the integration of language, emotion, and body, and that surface change can’t last without a shift in the deeper Way of Being that sources it. Janet understands this in her bones. The Self AND Systems approach she names is the kind of integrated thinking the field has long needed.",
    name: "Alan Sieler",
    role: "Founder & Director, Ontological Coaching Institute · Author of ",
    roleBook: "Coaching to the Human Soul",
  },
  {
    quote: "There are few books that take seriously what coaches in the ontological tradition have long known: that the way a leader is Being determines everything else. Janet writes about this for leaders themselves, with care, humanity and wisdom. Beyond Business As Usual is a careful bridge between developmental scholarship and the lived practice of leading.",
    name: "Karen White",
    role: "Director of Training, Ontological Coaching Institute",
  },
  {
    quote: "One of the joys of being a professor is to witness the arc of their students’ development. It was a great pleasure to read how Janet Macaluso has deftly integrated her education and experience in Beyond Business As Usual. It brings to leadership what organization development has long argued: the individual and the system are not separate issues but a powerful and integrated force. The leadership challenges of this era cannot be answered by refining what we have already been doing. They require a regenerative move — toward developing leaders and the systems they shape as one dynamic process.",
    name: "Christopher G. Worley",
    role: "Research Professor (Emeritus), Pepperdine Graziadio School of Business",
  },
  {
    quote: "I’ve spent tens of thousands on training programs for myself and my employees over the years. But your regenerative approach made the most lasting impact.",
    name: "Ray Ciccolo",
    role: "Owner, Village Automotive Group",
  },
  {
    quote: "Working with Janet was a game-changer. Her unique approach stood out above other coaches.",
    name: "Puja Vohra",
    role: "Clean Energy & Climate · Nonprofit Board Member",
  },
  {
    quote: "Janet elevates your leadership game.",
    name: "Christina Peters",
    role: "Founder, The Art of Self",
  },
];

const myths = [
  { title: "Information is transformation", description: "Knowing more rarely changes how anyone leads." },
  { title: "Change behavior, change outcome", description: "Behavior is the surface. The system underneath writes the script." },
  { title: "Whack-a-mole problem solving", description: "Treat symptoms and another problem always pops up." },
  { title: "Standardization across the board", description: "Sameness feels efficient and slowly kills what keeps you alive." },
  { title: "Training is development", description: "You can teach a skill in an afternoon. Development is another order of work." },
];

const chapters = [
  { title: "Why it doesn’t stick", description: "Why information, training, and even well-designed development fail to last." },
  { title: "The paradigm underneath", description: "How the worldview sourcing your decisions shapes every outcome before you choose." },
  { title: "The limits of problem-solving", description: "Why even skilled problem-solving can keep you from a living system’s potential." },
  { title: "Leading from essence", description: "What opens up when leaders stop performing a role and lead from their core." },
  { title: "Development for everyone", description: "How to build organizations where growth happens continuously, in the flow of work." },
];

const audiences = [
  "Senior change leaders in healthcare and technology",
  "HR, OD, and L&D professionals who sense the old playbook has run out",
  "Coaches and consultants who want to build capacity, not dependency",
  "Managers tired of upgrading tools while nothing underneath changes",
];

export const bookEditions = [
  {
    title: "Kindle",
    format: "Ebook",
    description: "Read it now on any device, or free on Kindle Unlimited.",
    features: ["Instant download", "Free to read on Kindle Unlimited", "Plus four Self and Systems tools, yours after you buy"],
    price: "$0.99",
    priceValue: 0.99,
    cta: "Get the Kindle edition",
    icon: BookOpen,
  },
  {
    title: "Paperback",
    format: "Print",
    description: "The physical book, for marking up and keeping close.",
    features: ["Ships from Amazon", "Free delivery with Prime", "Plus four Self and Systems tools, yours after you buy"],
    price: "$19.99",
    priceValue: 19.99,
    cta: "Get the paperback",
    icon: Package,
  },
];

const faqs = [
  {
    question: "How is this different from the leadership books on my shelf?",
    answer: "Most work on the individual leader and leave the system alone. This develops the self and the system together, which is why the change tends to hold instead of fading after the workshop.",
  },
  {
    question: "Do I need to read it in order?",
    answer: "You can move around, though the Intermezzos build on each other. They’re the practices between chapters, and the part that turns reading into development.",
  },
  {
    question: "Can I use this with my team?",
    answer: "Yes, and it’s built for that. The team option includes bulk copies and a guide for running the practices with a group.",
  },
  {
    question: "What formats is it available in?",
    answer: "Paperback and Kindle ebook. The Kindle edition is free to read on Kindle Unlimited.",
  },
];

function TheBook() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");

  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="book-page">
      <section className="book-hero" aria-labelledby="book-title"><div className="page-width book-hero-layout">
        <div className="book-hero-copy">
          <h1 id="book-title">Build capacity,<br /><span>not dependency.</span></h1>
          <p className="book-hero-name">Beyond Business As Usual</p>
          <p className="book-hero-deck">5 myths stalling team growth, and how regenerative leadership builds capacity, not dependency.</p>
          <p className="book-hero-description">Most leadership development is fast food. Quick, predictable, and it leaves your people undernourished. This book is about something slower and more alive, developing the capabilities, culture, and consciousness that make your teams, and you, non-displaceable.</p>
          <p className="book-hero-approach">A DevelopmentALL™ Approach</p>
          <div className="book-hero-actions">
            <Button variant="editorial" asChild><a href={AMAZON_URL} target="_blank" rel="noreferrer">Get the book <ArrowUpRight /></a></Button>
            <Button variant="text" onClick={() => goToSection("inside")}>What’s inside <ArrowRight /></Button>
          </div>
        </div>
        <div className="book-hero-art"><img src={bookCover.url} alt="Beyond Business As Usual, a book by Janet Macaluso" fetchPriority="high" /></div>
      </div></section>

      <section className="section book-praise" id="praise" aria-labelledby="praise-title"><div className="page-width">
        <div className="book-section-heading book-centered-heading">
          <h2 id="praise-title">What leaders and the field are saying.</h2>
          <p>Voices from the regenerative and ontological traditions the book draws on, and the leaders putting it to work.</p>
        </div>
        <div className="book-testimonials">{testimonials.map(testimonial => <figure className="book-testimonial" key={testimonial.name}>
          <blockquote><span className="book-quote-mark" aria-hidden="true">“</span><p>{testimonial.quote}</p></blockquote>
          <figcaption><strong>{testimonial.name}</strong><span>{testimonial.role}{testimonial.roleBook && <em>{testimonial.roleBook}</em>}</span></figcaption>
        </figure>)}</div>
        <p className="book-testimonial-note">Testimonials were received via text, email, video submission, or social media. They are individual experiences and may not be typical, and your results may vary.</p>
      </div></section>

      <section className="section book-problem" aria-labelledby="problem-title"><div className="page-width book-editorial-grid">
        <h2 id="problem-title">We’ve been feeding leaders Happy Meals.</h2>
        <div className="prose">
          <p>You’ve worked harder, invested more, run the retreats, and rolled out the new initiatives. A lot of it still feels stuck in business as usual. That isn’t a motivation problem or a skills gap. It’s the predictable result of five leadership myths so internalized they no longer feel like beliefs.</p>
          <p>Quick fixes give the illusion of progress, the way fast food fills an empty stomach. Your people end up <strong>upgrading their tools and rarely upgrading their consciousness</strong>, learning to cope with broken systems instead of changing them.</p>
          <blockquote className="book-pullquote">“They’re someone else’s answers to someone else’s questions, developed in someone else’s context.”</blockquote>
        </div>
      </div></section>

      <section className="section book-myths" id="myths" aria-labelledby="myths-title"><div className="page-width">
        <div className="book-section-heading">
          <h2 id="myths-title">Five myths that keep good leaders stuck.</h2>
          <p>Each one sounds sensible. Each one quietly holds your organization in place. The book takes them apart, one chapter at a time.</p>
        </div>
        <ol className="book-myth-list">{myths.map((myth, index) => <li key={myth.title}>
          <span className="book-myth-number" aria-hidden="true">{index + 1}</span>
          <h3>{myth.title}</h3>
          <p>{myth.description}</p>
        </li>)}</ol>
      </div></section>

      <section className="section book-alternative" aria-labelledby="alternative-title"><div className="page-width">
        <h2 id="alternative-title">From self-development to a Self <em>AND</em> System mind.</h2>
        <p>Real transformation can’t be bottled, branded, or reduced to a checklist. It’s a regenerative, living process. Not a recipe you follow, but a practice you inhabit. I call it DevelopmentALL Leadership™, and it develops the self and the system at once.</p>
      </div></section>

      <section className="section book-inside" id="inside" aria-labelledby="inside-title"><div className="page-width book-editorial-grid">
        <div className="book-inside-intro">
          <h2 id="inside-title">A way of working with life, not another trend.</h2>
          <div className="prose"><p>Every chapter names a familiar pitfall, then shows you how to un-learn business as usual. Between the chapters are <strong>Intermezzos</strong>, short practices that let you feel your own development. You’ll be tempted to skip them. Don’t.</p></div>
        </div>
        <div className="book-chapter-list">{chapters.map(chapter => <article key={chapter.title}><span aria-hidden="true" /><div><h3>{chapter.title}</h3><p>{chapter.description}</p></div></article>)}</div>
      </div></section>

      <section className="section book-audience" aria-labelledby="audience-title"><div className="page-width book-editorial-grid">
        <div className="book-section-heading">
          <h2 id="audience-title">For people responsible for other people’s growth.</h2>
          <p>If you want a weekend shortcut or a plug-and-play module, this isn’t that, and I’d rather tell you now. Standing apart from the quick-fix culture takes patience and a little courage.</p>
        </div>
        <ul className="book-audience-list">{audiences.map(audience => <li key={audience}><ArrowRight aria-hidden="true" /><span>{audience}</span></li>)}</ul>
      </div></section>

      <section className="section book-author" id="about" aria-labelledby="author-title"><div className="page-width book-author-layout">
        <img className="book-author-photo" src={janetPortrait.url} alt="Janet Macaluso outdoors, smiling" loading="lazy" />
        <div className="book-author-copy">
          <h2 id="author-title">Janet Macaluso</h2>
          <div className="prose">
            <p>I’m a leadership strategist. For 27 years I worked inside global organizations in HR, organizational development, learning, and talent before going independent. I studied for nearly a decade inside Carol Sanford’s regenerative community, alongside the living-systems thinkers who shaped this work.</p>
            <p>My work exposes the myths that keep organizations stuck in old modes of thinking, and helps leaders build a regenerative paradigm fit for the 21st century. I’d rather help you build something that holds after I’m gone, in your people and your systems both.</p>
          </div>
          <ul className="book-credentials" aria-label="Janet's credentials"><li>MSOD</li><li>Ed.M</li><li>CPC</li><li>27 years in global orgs</li></ul>
        </div>
      </div></section>

      <section className="section book-buy" id="buy" aria-labelledby="buy-title"><div className="page-width">
        <div className="book-section-heading book-centered-heading"><h2 id="buy-title">Two ways to begin.</h2></div>
        <div className="book-editions">{bookEditions.map(edition => <article className="book-edition" key={edition.title}>
          <edition.icon className="book-edition-icon" aria-hidden="true" strokeWidth={1.4} />
          <h3>{edition.title}</h3>
          <p className="book-edition-format">{edition.format}</p>
          <p className="book-edition-description">{edition.description}</p>
          <ul>{edition.features.map(feature => <li key={feature}><Check aria-hidden="true" /><span>{feature}</span></li>)}</ul>
          <p className="book-price">{edition.price}</p>
          <Button variant="editorial" asChild><a href={AMAZON_URL} target="_blank" rel="noreferrer">{edition.cta} <ArrowUpRight /></a></Button>
        </article>)}</div>
      </div></section>

      <section className="section book-faq" aria-labelledby="faq-title"><div className="page-width book-faq-layout">
        <h2 id="faq-title">Questions you might be holding.</h2>
        <div className="book-faq-list">{faqs.map((faq, index) => {
          const open = openFaq === index;
          return <article className={open ? "book-faq-item is-open" : "book-faq-item"} key={faq.question}>
            <h3><button id={`book-faq-button-${index}`} type="button" aria-expanded={open} aria-controls={`book-faq-answer-${index}`} onClick={() => setOpenFaq(open ? null : index)}><span>{faq.question}</span><ChevronDown aria-hidden="true" /></button></h3>
            <div className="book-faq-answer" id={`book-faq-answer-${index}`} role="region" aria-labelledby={`book-faq-button-${index}`} aria-hidden={!open}><div><p>{faq.answer}</p></div></div>
          </article>;
        })}</div>
      </div></section>

      <section className="book-final" aria-labelledby="book-final-title"><div className="page-width">
        <h2 id="book-final-title">One question to carry in.</h2>
        <p>Don’t take this as another spike of insight from an expert. Take the question I put to the leaders I work with, and sit with it.</p>
        <blockquote>“Am I consuming, or am I creating something new.”</blockquote>
        <Button variant="editorial" asChild><a href={AMAZON_URL} target="_blank" rel="noreferrer">Get the book <ArrowUpRight /></a></Button>
        <p className="book-final-signature">DevelopmentALL™ Leadership · Janet Macaluso</p>
      </div></section>
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent className="booking-dialog"><DialogTitle>{dialog === "resources" ? "Insights & Resources" : "Let's start a conversation."}</DialogTitle><DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}
