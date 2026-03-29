import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";

const BookCallPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    service: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://formspree.io/f/mzdkdrro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <div className="grain-overlay pt-16">
      <Helmet>
        <title>Book a Strategy Call | Vanriel Media</title>
        <meta name="description" content="Book a brand growth strategy call with Vanriel Media. Discuss your goals, get a custom media roadmap, and learn how we can help grow your brand." />
        <meta property="og:title" content="Book a Strategy Call | Vanriel Media" />
        <meta property="og:description" content="Book a brand growth strategy call with Vanriel Media. Discuss your goals, get a custom media roadmap, and learn how we can help grow your brand." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Strategy Call | Vanriel Media" />
        <meta name="twitter:description" content="Book a brand growth strategy call with Vanriel Media. Discuss your goals and get a custom media roadmap." />
        <meta name="twitter:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/88fb8cc4-3867-48cd-a55f-8aa958419195/id-preview-cf96a039--743d83c2-7864-4d94-bec9-2c9d2f51c4d3.lovable.app-1773769359528.png" />
      </Helmet>
      <section className="py-[15vh] border-b border-border">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <p className="section-label mb-4">Let's Talk</p>
            <h1 className="display-heading text-[clamp(2rem,6vw,5rem)] mb-6">
              Book a Brand Growth Strategy Call
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              On this call we will discuss your brand goals, current media strategy, opportunities to grow your audience, and how Vanriel Media can help.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-[10vh]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <SectionReveal>
              {submitted ? (
                <div className="card-highlight bg-card p-12 text-center">
                  <div className="w-16 h-16 border border-foreground/20 rotate-45 mx-auto mb-8 flex items-center justify-center">
                    <span className="text-2xl -rotate-45">✓</span>
                  </div>
                  <h3 className="font-display font-black text-2xl mb-4">Request Received</h3>
                  <p className="text-muted-foreground">We'll be in touch within 24 hours to schedule your strategy call.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {[
                    { label: "Name", key: "name", type: "text", placeholder: "Your full name" },
                    { label: "Email", key: "email", type: "email", placeholder: "your@email.com" },
                    { label: "Brand / Business", key: "brand", type: "text", placeholder: "Your brand or business name" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="section-label block mb-3">{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        value={formData[field.key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        className="w-full bg-transparent border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/30 transition-colors"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="section-label block mb-3">Service Interest</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      required
                      className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-foreground/30 transition-colors appearance-none"
                    >
                      <option value="" className="bg-background">Select a service</option>
                      <option value="content-shoot" className="bg-background">Content Shoot Day</option>
                      <option value="content-engine" className="bg-background">Monthly Content Engine</option>
                      <option value="social-management" className="bg-background">Social Media Content Management</option>
                      <option value="brand-launch" className="bg-background">Brand Launch Package</option>
                      <option value="event-coverage" className="bg-background">Event Media Coverage</option>
                    </select>
                  </div>

                  <div>
                    <label className="section-label block mb-3">Budget Range</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      required
                      className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-foreground/30 transition-colors appearance-none"
                    >
                      <option value="" className="bg-background">Select budget range</option>
                      <option value="2k-5k" className="bg-background">$2,000 – $5,000</option>
                      <option value="5k-10k" className="bg-background">$5,000 – $10,000</option>
                      <option value="10k+" className="bg-background">$10,000+</option>
                    </select>
                  </div>

                  <Button variant="hero" size="lg" type="submit" className="w-full">
                    Schedule Call
                  </Button>
                </form>
              )}
            </SectionReveal>

            {/* Info */}
            <SectionReveal delay={0.15}>
              <div className="space-y-12">
                <div>
                  <p className="section-label mb-4">What to Expect</p>
                  <ul className="space-y-4">
                    {[
                      "30-minute strategy session",
                      "Brand audit and opportunity analysis",
                      "Custom media growth roadmap",
                      "Clear pricing and next steps",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-foreground/80">
                        <div className="w-2 h-2 bg-foreground/30 rotate-45 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card-highlight bg-card p-8">
                  <p className="section-label mb-4">Performance is not an accident</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Every great brand was built with intention. Let's discuss how Vanriel Media can apply Olympic-level discipline to your brand's growth strategy.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookCallPage;
