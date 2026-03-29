import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import founderImg from "@/assets/founder.jpg";

const AboutPage = () => {
  return (
    <div className="grain-overlay pt-16">
      <Helmet>
        <title>About | Vanriel Media</title>
        <meta name="description" content="Learn about Vanriel Media, founded by Jamaican Olympic silver medalist Fitzroy Dunkley. We help athletes, entrepreneurs, and businesses build powerful brands through strategic media and storytelling." />
        <meta property="og:title" content="About | Vanriel Media" />
        <meta property="og:description" content="Learn about Vanriel Media, founded by Jamaican Olympic silver medalist Fitzroy Dunkley. Strategic media and storytelling for athletes and entrepreneurs." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About | Vanriel Media" />
        <meta name="twitter:description" content="Learn about Vanriel Media, founded by Jamaican Olympic silver medalist Fitzroy Dunkley. Strategic media and storytelling for athletes and entrepreneurs." />
        <meta name="twitter:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
      </Helmet>
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">About</p>
            <h1 className="display-heading text-[clamp(2.5rem,8vw,7rem)] mb-6">About Vanriel Media</h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Helping individuals and brands turn attention into opportunity.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <img src={founderImg} alt="Fitzroy Dunkley, Jamaican Olympic silver medalist and founder of Vanriel Media" className="w-full aspect-[3/4] object-cover grayscale" />
            </SectionReveal>
            <SectionReveal delay={0.15}>
              <p className="section-label mb-6">Our Story</p>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Vanriel Media was founded to help athletes, entrepreneurs, and businesses build powerful brands through strategic media and storytelling.
                </p>
                <p>
                  The founder's background as an Olympic medalist and business consultant provides a unique understanding of both performance and business strategy.
                </p>
                <p>
                  This combination allows Vanriel Media to help clients grow attention and turn it into real opportunities, from sponsorship deals to customer acquisition to market leadership.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <p className="section-label mb-8">Mission</p>
            <h2 className="display-heading text-[clamp(2rem,6vw,5rem)] max-w-4xl mx-auto mb-8">
              Turning Attention Into Opportunity
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We believe that every athlete, entrepreneur, and business has a story worth telling. Our job is to tell it in a way that builds brands and drives revenue.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-16">Values</p>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Discipline", desc: "Olympic-level commitment to every project. We don't cut corners." },
              { title: "Strategy", desc: "Every piece of content is designed to serve a business objective." },
              { title: "Excellence", desc: "Premium quality in production, storytelling, and client results." },
            ].map((v, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="card-highlight bg-card p-10">
                  <span className="text-xs font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display font-black text-2xl tracking-[-0.02em] mt-4 mb-4">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[20vh]">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="display-heading text-[clamp(2rem,6vw,5rem)] mb-8">Let's Build Together</h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <Button variant="hero" size="lg" asChild>
              <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
            </Button>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
