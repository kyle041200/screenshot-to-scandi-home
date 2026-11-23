import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Brand() {
  return <Link to="/" className="brand" aria-label="Learning2LEAD homepage"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span><span>Learning<span className="brand-two">2</span><strong>LEAD</strong></span></Link>;
}

export function goToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export function SiteHeader({ onContact, onResources }: { onContact: () => void; onResources: () => void }) {
  const [mobile, setMobile] = useState(false);
  const [services, setServices] = useState(false);
  const closeMenus = () => { setMobile(false); setServices(false); };
  return <header className="site-header"><div className="header-inner"><Brand />
    <Button variant="nav" size="icon" className="mobile-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</Button>
    <nav className={`main-nav ${mobile ? "is-open" : ""}`} aria-label="Main navigation">
      <div className="work-menu"><div className="work-menu-controls"><Button variant="nav" asChild><Link to="/work-with-me" onClick={closeMenus}>Work With Me</Link></Button><Button variant="nav" size="icon" className="work-menu-toggle" aria-label="Show coaching options" onClick={() => setServices(!services)} aria-expanded={services} aria-controls="services-menu"><ChevronDown className={services ? "rotate-180" : ""} /></Button></div>
        {services && <div className="services-menu" id="services-menu">
          <Button variant="nav" asChild><Link to="/work-with-me" hash="executive" onClick={closeMenus}><span>1:1 Executive Coaching<small>Best Future Self Now™</small></span><ArrowUpRight /></Link></Button>
          <Button variant="nav" asChild><Link to="/work-with-me" hash="community" onClick={closeMenus}><span>Group Leadership Coaching<small>Being & Becoming™</small></span><ArrowUpRight /></Link></Button>
          <Button variant="nav" asChild><Link to="/work-with-me" hash="transformation" onClick={closeMenus}><span>Team Transformation Coaching<small>Beyond Business as Usual</small></span><ArrowUpRight /></Link></Button>
        </div>}
      </div>
      <Button variant="nav" asChild><Link to="/" hash="approach" onClick={closeMenus}>My Approach</Link></Button>
      <Button variant="nav" asChild><Link to="/" hash="janet" onClick={closeMenus}>Meet Janet</Link></Button>
      <Button variant="nav" onClick={() => { setMobile(false); onResources(); }}>Insights & Resources</Button>
      <Button variant="nav" asChild><a href="https://learning2lead.com/beyondbusinessasusual" target="_blank" rel="noreferrer">The Book</a></Button>
      <Button variant="editorial" onClick={() => { setMobile(false); onContact(); }}>Let's Talk <ArrowUpRight /></Button>
    </nav>
  </div></header>;
}