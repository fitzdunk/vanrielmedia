import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Content Shoot Day",
    price: "$2,000 – $5,000",
    desc: "Walk in with a vision, walk out with video, photos, and clips ready to post. One shoot day produces enough content to keep your brand active and consistent for weeks across Instagram, TikTok, and YouTube.",
    includes: ["Professional video production", "Photography", "Short-form video edits", "Social media ready clips"],
  },
  {
    num: "02",
    title: "Monthly Content Engine",
    price: "$2,500 – $6,000/mo",
    desc: "We handle the shoot, the edits, the strategy, and the analytics so you can focus on performing. Your brand stays active, consistent, and growing without you having to think about it.",
    includes: ["Monthly content shoot", "Short-form video editing", "Posting strategy", "Analytics reporting"],
  },
  {
    num: "03",
    title: "Social Media Content Management",
    price: "$2,000 – $5,000/mo",
    desc: "We manage your content strategy, editing, posting, and optimization across platforms. Built for athletes and entrepreneurs who want a consistent, professional presence that positions them for deals, partnerships, and opportunities.",
    includes: ["Content strategy", "Editing", "Growth optimization", "Brand positioning"],
  },
  {
    num: "04",
    title: "Brand Launch Package",
    price: "$5,000 – $12,000",
    desc: "Built for athletes transitioning out of sport and entrepreneurs starting fresh. We build your brand strategy, shoot your launch content, create your brand video, and set up your social media presence so you hit the ground running with a brand that looks the part from day one.",
    includes: ["Brand strategy", "Brand video", "Launch content", "Social media setup"],
  },
  {
    num: "05",
    title: "Event Media Coverage",
    price: "$3,000 – $10,000",
    desc: "From track meets to brand activations, we capture the energy of your event through video coverage, athlete interviews, highlight clips, and promotional recap content. Built for leagues, brands, and athletes who want their moments to live beyond the moment.",
    includes: ["Event video coverage", "Interviews", "Highlight clips", "Promotional recap content"],
  },
];

const ServicesPage = () => {
  return (
    <div className="grain-overlay pt-16">
      <Helmet>
        <title>Services | Vanriel Media</title>
        <meta name="description" content="Explore Vanriel Media's services including content shoot days, monthly content engines, social media management, brand launches, and event media coverage for athletes and entrepreneurs." />
        <meta property="og:title" content="Services | Vanriel Media" />
        <meta property="og:description" content="Explore Vanriel Media's services including content shoot days, monthly content engines, social media management, brand launches, and event media coverage." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Services | Vanriel Media" />
        <meta name="twitter:description" content="Explore Vanriel Media's services including content shoot days, monthly content engines, social media management, brand launches, and event media coverage." />
        <meta name="twitter:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
      </Helmet>
      {/* Header */}
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">Services</p>
            <h1 className="display-heading text-[clamp(2.5rem,8vw,7rem)] mb-6">Our Services</h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Vanriel Media provides strategic media production and brand growth services for athletes, entrepreneurs, and businesses.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Services */}
      {services.map((service, i) => (
        <section key={i} className="border-b border-border">
          <div className="container mx-auto px-6 py-[10vh]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <SectionReveal className="lg:col-span-7">
                <div className="flex items-start gap-6 mb-6">
                  <span className="text-muted-foreground font-mono text-sm mt-2">{service.num}</span>
                  <div>
                    <h2 className="font-display font-black text-3xl md:text-4xl tracking-[-0.03em] mb-2">{service.title}</h2>
                    <p className="text-xl font-mono tabular-nums text-muted-foreground">{service.price}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">{service.desc}</p>
                <Button variant="hero-outline" asChild>
                  <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer" className="gap-3">
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </SectionReveal>
              <SectionReveal delay={0.15} className="lg:col-span-5">
                <p className="section-label mb-6">Includes</p>
                <ul className="space-y-4">
                  {service.includes.map((item, j) => (
                    <li key={j} className="flex items-center gap-4 text-foreground/80">
                      <div className="w-2 h-2 bg-foreground/30 rotate-45 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-[20vh]">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="display-heading text-[clamp(2rem,6vw,5rem)] mb-8">Ready to Start?</h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Get a Quote</Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
