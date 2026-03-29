import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import heroBg from "@/assets/hero-bg.jpg";
import founderImg from "@/assets/founder.jpg";
import { ArrowRight } from "lucide-react";

const services = [
  { num: "01", title: "Content Shoot Day", desc: "One focused shoot day that gives you weeks of professional content across every platform." },
  { num: "02", title: "Monthly Content Engine", desc: "A done-for-you content system that keeps your brand growing every single month." },
  { num: "03", title: "Social Media Content Management", desc: "Full account management built to grow your following and turn attention into opportunity." },
  { num: "04", title: "Brand Launch Package", desc: "Everything you need to launch your brand the right way from day one." },
  { num: "05", title: "Event Media Coverage", desc: "Professional coverage that turns your event into content that keeps working long after the day is over." },
];

const authorityPoints = [
  { title: "Founded by an Olympic medalist", desc: "Fitzroy Dunkley represented Jamaica on the world stage. He knows what it takes to compete at the highest level, and builds brands the same way." },
  { title: "Proven experience creating content that attracts large digital audiences", desc: "Built a 200K+ following across platforms by creating content that actually connects, not just content that posts." },
  { title: "Professional media production", desc: "Studio-quality video, graphics, and storytelling tailored to each platform." },
  { title: "Strategic storytelling for modern platforms", desc: "Every piece of content has a purpose: to grow your audience, build your credibility, or drive revenue." },
  { title: "Built to create content that attracts opportunity", desc: "We don't measure success in likes. We measure it in the quality of content we create and the opportunities it helps unlock." },
];

const Index = () => {
  return (
    <div className="grain-overlay">
      <Helmet>
        <title>Vanriel Media | High-Performance Brand Growth & Media Production</title>
        <meta name="description" content="Vanriel Media creates content for athletes, entrepreneurs, and businesses looking to attract brand deals, partnerships, and opportunities. Founded by Jamaican Olympic medalist Fitzroy Dunkley." />
        <meta property="og:title" content="Vanriel Media | High-Performance Brand Growth & Media Production" />
        <meta property="og:description" content="Vanriel Media creates content for athletes, entrepreneurs, and businesses looking to attract brand deals, partnerships, and opportunities. Founded by Jamaican Olympic medalist Fitzroy Dunkley." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vanriel Media | High-Performance Brand Growth & Media Production" />
        <meta name="twitter:description" content="Vanriel Media creates content for athletes, entrepreneurs, and businesses looking to attract brand deals, partnerships, and opportunities. Founded by Jamaican Olympic medalist Fitzroy Dunkley." />
        <meta name="twitter:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
      </Helmet>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Fitzroy Dunkley biting his Olympic silver medal in Jamaica Puma kit" className="w-full h-full object-cover object-[center_20%] grayscale opacity-30" />
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/60 to-background" />
          <div className="absolute inset-0 bg-background/40" />
        </div>
        <div className="relative container mx-auto px-6 py-32 text-center">
          <SectionReveal>
            <p className="section-label mb-8">Vanriel Media</p>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h1 className="display-heading text-[clamp(2.5rem,12vw,10rem)] mb-8">
              Content That<br />Builds Brands
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Founded by Jamaican Olympic Medalist Fitzroy Dunkley. Vanriel Media helps athletes and entrepreneurs build audiences, attract opportunities, and turn content into revenue.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/services">View Our Services</Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { stat: "200K+", label: "Social Followers" },
              { stat: "Olympic", label: "Athlete and Entrepreneur" },
              { stat: "Fortune 100", label: "Consulting Experience" },
            ].map((item, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center gap-2">
                  <span className="font-display font-black text-3xl md:text-4xl tracking-[-0.03em]">{item.stat}</span>
                  <span className="text-sm uppercase tracking-[0.15em] text-muted-foreground font-bold">{item.label}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Authority */}
      <section className="py-[20vh] border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <SectionReveal className="lg:col-span-4">
              <p className="section-label mb-4">01 / Why Vanriel</p>
              <h2 className="font-display font-black text-4xl md:text-5xl tracking-[-0.03em] leading-[1.1]">
                The Olympian Edge
              </h2>
            </SectionReveal>
            <div className="lg:col-span-8">
              {authorityPoints.map((point, i) => (
                <SectionReveal key={i} delay={i * 0.08}>
                  <div className="border-t border-border/50 py-6 group">
                    <div className="flex items-center gap-6">
                      <div className="w-3 h-3 border border-foreground/30 rotate-45 group-hover:bg-foreground/20 transition-colors flex-shrink-0" />
                      <p className={`text-xl md:text-2xl font-display font-bold tracking-[-0.02em] ${i === 0 ? "text-foreground" : "text-muted-foreground"}`}>
                        {point.title}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3 ml-9">{point.desc}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="py-[20vh] border-t border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">02 / Who We Help</p>
            <h2 className="font-display font-black text-4xl md:text-5xl tracking-[-0.03em] leading-[1.1] mb-16">
              Built for Performers
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Athletes", desc: "Build your personal brand with content that positions you to attract sponsorship and NIL opportunities." },
              { title: "Entrepreneurs", desc: "Turn your expertise into content that builds authority and attracts the right opportunities." },
              { title: "Businesses", desc: "Scale your brand with high-quality media and social storytelling." },
            ].map((item, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="card-highlight bg-card p-10 hover:bg-secondary/50 transition-colors duration-500">
                  <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center mb-6">
                    <span className="text-xs font-bold font-display">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display font-black text-2xl tracking-[-0.02em] mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-[20vh] border-t border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">03 / Services</p>
            <h2 className="font-display font-black text-4xl md:text-5xl tracking-[-0.03em] leading-[1.1] mb-16">
              What We Do
            </h2>
          </SectionReveal>
          {services.map((service, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <Link to="/services" className="group border-t border-border/50 py-8 grid grid-cols-12 gap-4 items-center hover:bg-secondary/30 transition-all duration-500 px-4 -mx-4">
                <span className="col-span-2 md:col-span-1 text-muted-foreground font-mono text-sm">{service.num}</span>
                <span className="col-span-6 md:col-span-5 text-xl md:text-2xl font-display font-bold uppercase tracking-[-0.02em]">{service.title}</span>
                <span className="hidden md:block col-span-4 text-muted-foreground text-sm">{service.desc}</span>
                <span className="col-span-4 md:col-span-2 flex justify-end">
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-2 transition-all duration-300" />
                </span>
              </Link>
            </SectionReveal>
          ))}
          <SectionReveal delay={0.4}>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">Not sure which service is right for you?</p>
              <Button variant="hero" size="lg" asChild>
                <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-[20vh] border-t border-border bg-card">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="display-heading text-[clamp(2rem,6vw,5rem)] mb-6">
              Let's Build Something Together
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              We're selective about who we work with. If you're ready to grow, let's talk.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <Button variant="hero" size="lg" asChild>
              <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
            </Button>
          </SectionReveal>
        </div>
      </section>

      {/* Founder */}
      <section className="py-[20vh] border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-0 items-center">
            <SectionReveal className="lg:col-span-7 relative">
              <img src={founderImg} alt="Fitzroy Dunkley, Jamaican Olympic silver medalist and founder of Vanriel Media" className="w-full aspect-[3/4] object-cover grayscale" />
            </SectionReveal>
            <SectionReveal delay={0.2} className="lg:col-span-5 bg-background p-8 md:p-12 lg:-ml-24 relative z-10">
              <p className="section-label mb-4">05 / Founder</p>
              <h2 className="font-display font-black text-3xl md:text-4xl tracking-[-0.03em] leading-[1.1] mb-6">
                Meet the Founder
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                I'm Fitzroy Dunkley, a Jamaican Olympic Silver Medalist, LSU alumnus, and founder of Vanriel Media. I spent years competing at the highest level representing Jamaica and Puma on the world stage. When my athletic career ended, I took everything I learned about performance, discipline, and storytelling and applied it to building brands online. I've grown my own audience to 200K+ followers, consulted for Fortune 100 companies, and hosted Roots and Records, a podcast covering track, culture, and everything in between. I built Vanriel Media because I know what athletes and entrepreneurs need: not just content, but content that actually moves the needle.
              </p>
              <Button variant="hero-outline" asChild>
                <a href="https://calendly.com/vanrielmedia/strategy-call" target="_blank" rel="noopener noreferrer">Book a Strategy Call</Link>
              </Button>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[20vh] border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="display-heading text-[clamp(2rem,8vw,6rem)] mb-8">
              Build Your Brand<br />With Powerful Media
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
              We apply Olympic-level discipline to your brand's media engine.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.2}>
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

export default Index;
