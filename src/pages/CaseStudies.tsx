import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import caseStudy1 from "@/assets/case-study-1.jpg";
import caseStudy2 from "@/assets/case-study-2.jpg";
import caseStudy3 from "@/assets/case-study-3.jpg";

const caseStudies = [
  {
    title: "Pro Athlete Brand Launch",
    image: caseStudy1,
    problem: "A professional athlete had no digital presence despite a massive fan following. They were missing sponsorship opportunities and failing to monetize their personal brand.",
    solution: "Vanriel Media developed a full brand strategy, produced a series of high-quality content shoots, and launched a social media presence across three platforms simultaneously.",
    outcome: "150K+ followers in 6 months. Three major sponsorship deals secured within the first year. Content consistently generating 500K+ monthly impressions.",
  },
  {
    title: "Entrepreneur Content Engine",
    image: caseStudy2,
    problem: "A business consultant was spending hours creating content with minimal engagement and no clear strategy for converting followers into clients.",
    solution: "We implemented our Monthly Content Engine: a systematic approach to content creation with strategic storytelling, professional production, and analytics-driven optimization.",
    outcome: "300% increase in engagement. 2x increase in inbound leads. Content production time reduced by 80% for the client.",
  },
  {
    title: "Corporate Event Coverage",
    image: caseStudy3,
    problem: "A tech company's annual conference had no media strategy. Previous events had zero social media presence and no content to repurpose for marketing.",
    solution: "Vanriel Media provided full event media coverage including interviews, keynote highlights, behind-the-scenes content, and a professional recap video.",
    outcome: "50+ pieces of content produced from a single event. Recap video received 200K+ views. Event registration for the following year increased by 45%.",
  },
];

const CaseStudiesPage = () => {
  return (
    <div className="grain-overlay pt-16">
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">Case Studies</p>
            <h1 className="display-heading text-[clamp(2.5rem,8vw,7rem)] mb-6">Client Success Stories</h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Real results from real clients. See how Vanriel Media transforms brands through strategic media production.
            </p>
          </SectionReveal>
        </div>
      </section>

      {caseStudies.map((study, i) => (
        <section key={i} className="border-b border-border">
          <div className="container mx-auto px-6 py-[10vh]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <SectionReveal>
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
              </SectionReveal>
              <SectionReveal delay={0.15}>
                <p className="section-label mb-4">Case Study {String(i + 1).padStart(2, "0")}</p>
                <h2 className="font-display font-black text-3xl md:text-4xl tracking-[-0.03em] mb-8">{study.title}</h2>
                
                <div className="space-y-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] font-bold text-foreground mb-2">Problem</p>
                    <p className="text-muted-foreground leading-relaxed">{study.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] font-bold text-foreground mb-2">Solution</p>
                    <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] font-bold text-foreground mb-2">Outcome</p>
                    <p className="text-muted-foreground leading-relaxed">{study.outcome}</p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>
      ))}

      <section className="py-[20vh]">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="display-heading text-[clamp(2rem,6vw,5rem)] mb-8">Your Story is Next</h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <Button variant="hero" size="lg" asChild>
              <Link to="/book">Book a Strategy Call</Link>
            </Button>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
