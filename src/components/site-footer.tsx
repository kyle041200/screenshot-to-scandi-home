import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site-header";

export function SiteFooter({ onContact, onResources }: { onContact: () => void; onResources: () => void }) {
  return <footer className="site-footer"><div className="page-width">
    <div className="footer-top"><Brand /><nav className="footer-links" aria-label="Footer navigation">
      <Button variant="nav" asChild><Link to="/work-with-me">Work With Me</Link></Button>
      <Button variant="nav" asChild><Link to="/" hash="approach">My Approach</Link></Button>
      <Button variant="nav" asChild><Link to="/" hash="janet">Meet Janet</Link></Button>
      <Button variant="nav" onClick={onResources}>Insights &amp; Resources</Button>
      <Button variant="nav" asChild><a href="https://learning2lead.com/beyondbusinessasusual" target="_blank" rel="noreferrer">The Book</a></Button>
      <Button variant="nav" onClick={onContact}>Contact <ArrowUpRight /></Button>
    </nav></div>
    <div className="footer-bottom"><span>© 2026 Learning2LEAD. All rights reserved.</span><span>Leadership Beyond Business as Usual.</span></div>
  </div></footer>;
}