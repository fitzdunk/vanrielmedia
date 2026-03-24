import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";

const CaseStudiesPage = () => {
  return (
    <div className="grain-overlay pt-16 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 text-center">
        <SectionReveal>
          <h1 className="display-heading text-[clamp(2.5rem,8vw,7rem)] mb-6">
            Let's Build Something Together
          </h1>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            We're selective about who we work with. If you're ready to grow, let's talk.
          </p>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <Button variant="hero" size="lg" asChild>
            <Link to="/book">Book a Strategy Call</Link>
          </Button>
        </SectionReveal>
      </div>
    </div>
  );
};

export default CaseStudiesPage;
