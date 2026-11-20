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
  const navigateSection = (id: string) => { setMobile(false); setServices(false); goToSection(id); };
  return <header className="site-header"><div className="header-inner"><Brand />
    <Button variant="nav" size="icon" className="mobile-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</Button>
    <nav className={`main-nav ${mobile ? "is-open" : ""}`} aria-label="Main navigation">
      <div className="work-menu"><Button variant="nav" onClick={() => setServices(!services)} aria-expanded={services} aria-controls="services-menu">Work With Me <ChevronDown className={services ? "rotate-180" : ""} /></Button>
        {services && <div className="services-menu" id="services-menu">
          <Button variant="nav" onClick={() => navigateSection("executive")}><span>1:1 Executive Coaching<small>Best Future Self Now™</small></span><ArrowUpRight /></Button>
          <Button variant="nav" onClick={() => navigateSection("community")}><span>Group Leadership Coaching<small>Being & Becoming™</small></span><ArrowUpRight /></Button>
          <Button variant="nav" onClick={() => navigateSection("transformation")}><span>Team Transformation Coaching<small>Business & Beyond™</small></span><ArrowUpRight /></Button>
        </div>}
      </div>
      <Button variant="nav" onClick={() => navigateSection("approach")}>My Approach</Button>
      <Button variant="nav" onClick={() => navigateSection("janet")}>Meet Janet</Button>
      <Button variant="nav" onClick={() => { setMobile(false); onResources(); }}>Insights & Resources</Button>
      <Button variant="nav" asChild><a href="https://learning2lead.com/beyondbusinessasusual" target="_blank" rel="noreferrer">The Book</a></Button>
      <Button variant="editorial" onClick={() => { setMobile(false); onContact(); }}>Let's Talk <ArrowUpRight /></Button>
    </nav>
  </div></header>;
}