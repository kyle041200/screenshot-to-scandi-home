import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, ChevronDown, Download, Library, Mail, Menu, Users, Video, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const resourceItems = [
  { title: "Articles & Insights", description: "Fresh perspectives on leadership, change, and regenerative thinking.", icon: BookOpen, to: "/articles" as const },
  { title: "Free Leadership Tools", description: "Self-assessments, reflection exercises, and practical resources.", icon: Download, to: "/free-leadership-tools" as const },
  { title: "Resource Library", description: "Request access to individual assessments and reflection tools.", icon: Library, to: "/resource-library" as const },
  { title: "Videos & Learning", description: "Short lessons and conversations exploring leadership beyond business as usual.", icon: Video },
  { title: "Client Experiences", description: "Real stories of leadership development and organizational transformation.", icon: Users },
  { title: "Janet's Newsletter", description: "New ideas and reflections delivered through Substack.", icon: Mail },
];

export function Brand() {
  return <Link to="/" className="brand" aria-label="Learning2LEAD homepage"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span><span>Learning<span className="brand-two">2</span><strong>LEAD</strong></span></Link>;
}

export function goToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export function SiteHeader({ onContact, onResources }: { onContact: () => void; onResources: () => void }) {
  const [mobile, setMobile] = useState(false);
  const [services, setServices] = useState(false);
  const [resources, setResources] = useState(false);
  const closeMenus = () => { setMobile(false); setServices(false); setResources(false); };
  return <header className="site-header"><div className="header-inner"><Brand />
    <Button variant="nav" size="icon" className="mobile-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</Button>
    <nav className={`main-nav ${mobile ? "is-open" : ""}`} aria-label="Main navigation">
      <div className="work-menu"><div className="work-menu-controls"><Button variant="nav" asChild><Link to="/work-with-me" onClick={closeMenus}>Work With Me</Link></Button><Button variant="nav" size="icon" className="work-menu-toggle" aria-label="Show coaching options" onClick={() => { setServices(!services); setResources(false); }} aria-expanded={services} aria-controls="services-menu"><ChevronDown className={services ? "rotate-180" : ""} /></Button></div>
        {services && <div className="services-menu" id="services-menu">
          <Button variant="nav" asChild><Link to="/work-with-me" hash="executive" onClick={closeMenus}><span>1:1 Executive Coaching<small>Best Future Self Now™</small></span><ArrowUpRight /></Link></Button>
          <Button variant="nav" asChild><Link to="/work-with-me" hash="community" onClick={closeMenus}><span>Group Leadership Coaching<small>Being & Becoming™</small></span><ArrowUpRight /></Link></Button>
          <Button variant="nav" asChild><Link to="/work-with-me" hash="transformation" onClick={closeMenus}><span>Team Transformation Coaching<small>Beyond Business as Usual</small></span><ArrowUpRight /></Link></Button>
        </div>}
      </div>
      <Button variant="nav" asChild><Link to="/my-approach" onClick={closeMenus}>My Approach</Link></Button>
      <Button variant="nav" asChild><Link to="/meet-janet" onClick={closeMenus}>Meet Janet</Link></Button>
      <div className="work-menu">
        <Button variant="nav" onClick={() => { setResources(!resources); setServices(false); }} aria-expanded={resources} aria-controls="resources-menu">Insights & Resources <ChevronDown className={resources ? "rotate-180" : ""} /></Button>
        {resources && <div className="services-menu resources-menu" id="resources-menu">
          {resourceItems.map(({ title, description, icon: Icon, to }) => (
            to ? (
              <Button key={title} variant="nav" asChild>
                <Link to={to} onClick={closeMenus}><span className="resource-menu-item"><Icon className="resource-menu-icon" aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span></span></Link>
              </Button>
            ) : (
              <Button key={title} variant="nav" onClick={() => { closeMenus(); onResources(); }}>
                <span className="resource-menu-item"><Icon className="resource-menu-icon" aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span></span>
              </Button>
            )
          ))}
        </div>}
      </div>
      <Button variant="nav" asChild><Link to="/the-book" onClick={closeMenus}>The Book</Link></Button>
      <Button variant="editorial" onClick={() => { closeMenus(); onContact(); }}>Let's Talk <ArrowUpRight /></Button>
    </nav>
  </div></header>;
}