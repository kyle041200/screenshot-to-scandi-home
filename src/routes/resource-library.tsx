import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { submitResourceRequest } from "@/lib/free-tools.functions";
import { resourceRequestSchema, type ResourceKey } from "@/lib/resource-validation";
import tipSelfAssessment from "@/assets/tip-self-assessment.png.asset.json";
import enemiesOfLearning from "@/assets/enemies-of-learning.png.asset.json";
import beyondBusinessDiagnostic from "@/assets/beyond-business-diagnostic.png.asset.json";
import fourElementsOfTrust from "@/assets/four-elements-of-trust.png.asset.json";

export const Route = createFileRoute("/resource-library")({
  head: () => ({ meta: [
    { title: "Free Leadership Resources | Learning2LEAD" },
    { name: "description", content: "Request Janet Macaluso’s free leadership assessments and reflection tools: the TIP Self-Assessment, Enemies of Learning, Beyond Business As Usual Diagnostic, and Four Elements of Trust." },
    { property: "og:title", content: "Free Leadership Resources | Learning2LEAD" },
    { property: "og:description", content: "Choose from four practical resources for developing yourself and the systems you lead." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ResourceLibrary,
});

const resources: Array<{ key: ResourceKey; title: string; description: string; image: string; alt: string }> = [
  {
    key: "tip-self-assessment",
    title: "The TIP Self-Assessment",
    description: "A reflective check-in across the six dimensions of life where transitions tend to gather — a way to see what’s quietly shifting in your Purpose, your Work, and your Way of Being right now.",
    image: tipSelfAssessment.url,
    alt: "The TIP Self-Assessment checklist graphic",
  },
  {
    key: "enemies-of-learning",
    title: "The Enemies of Learning",
    description: "An honest look at the patterns that quietly close us down to learning — and the five worth staying with.",
    image: enemiesOfLearning.url,
    alt: "The Enemies of Learning signpost graphic",
  },
  {
    key: "beyond-business-diagnostic",
    title: "The Beyond Business As Usual Diagnostic",
    description: "An honest look at where your team is actually operating — and where the patterns of “business as usual” might still be running the show.",
    image: beyondBusinessDiagnostic.url,
    alt: "The Beyond Business As Usual Diagnostic gauge graphic",
  },
  {
    key: "four-elements-of-trust",
    title: "The Four Elements of Trust",
    description: "A practical way to see where trust is strong in an important relationship — and where the quiet work belongs.",
    image: fourElementsOfTrust.url,
    alt: "The Four Elements of Trust infographic",
  },
];

function ResourceRequestForm({ resource, title }: { resource: ResourceKey; title: string }) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const submitRequest = useServerFn(submitResourceRequest);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = { firstName, email, resource };
    const parsed = resourceRequestSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const result = await submitRequest({ data: parsed.data });
      setSubmittedName(result.firstName);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to save your request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedName) {
    return <div className="resource-request-success" role="status">
      <CheckCircle2 aria-hidden="true" />
      <div><h3>Thank you, {submittedName}.</h3><p>Your request for {title} has been received.</p></div>
    </div>;
  }

  return <form className="resource-request-form" aria-label={`Request ${title}`} onSubmit={handleSubmit} noValidate>
    <div className="resource-request-fields">
      <div className="tools-field">
        <label htmlFor={`${resource}-first-name`}>First Name</label>
        <input id={`${resource}-first-name`} name="firstName" type="text" autoComplete="given-name" placeholder="Your first name" value={firstName} onChange={event => setFirstName(event.target.value)} maxLength={100} required />
      </div>
      <div className="tools-field">
        <label htmlFor={`${resource}-email`}>Email Address</label>
        <input id={`${resource}-email`} name="email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={event => setEmail(event.target.value)} maxLength={255} required />
      </div>
    </div>
    {error && <p className="tools-form-error" role="alert">{error}</p>}
    <Button variant="editorial" type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit"}<ArrowRight /></Button>
  </form>;
}

function ResourceLibrary() {
  const [dialog, setDialog] = useState<"contact" | "resources" | null>(null);
  const openContact = () => setDialog("contact");
  const openResources = () => setDialog("resources");

  return <>
    <SiteHeader onContact={openContact} onResources={openResources} />
    <main className="resource-library-page">
      <section className="resource-library-intro" aria-labelledby="resource-library-title"><div className="page-width"><h1 id="resource-library-title">Free Leadership Resources</h1></div></section>
      {resources.map(resource => <section className="resource-request-section" id={resource.key} key={resource.key} aria-labelledby={`${resource.key}-title`}>
        <div className="page-width resource-request-layout">
          <img className="resource-request-image" src={resource.image} alt={resource.alt} width={1254} height={1254} loading={resource.key === "tip-self-assessment" ? "eager" : "lazy"} />
          <div className="resource-request-copy">
            <h2 id={`${resource.key}-title`}>{resource.title}</h2>
            <p className="resource-request-description">{resource.description}</p>
            <ResourceRequestForm resource={resource.key} title={resource.title} />
          </div>
        </div>
      </section>)}
    </main>
    <SiteFooter onContact={openContact} onResources={openResources} />
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent className="booking-dialog"><DialogTitle>{dialog === "resources" ? "Insights & Resources" : "Let's start a conversation."}</DialogTitle><DialogDescription>{dialog === "resources" ? "New perspectives on leadership, complexity, and change. Janet’s insights and resources will be available here soon." : "Janet’s booking calendar will be available here soon."}</DialogDescription></DialogContent></Dialog>
  </>;
}
