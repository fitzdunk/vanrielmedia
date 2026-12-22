import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import founderImg from "@/assets/founder.jpg";
const destinationImg = "/campaign-destination.webp";
import podcastImg from "@/assets/jtb-podcast.jpg";

const campaignLinks = {
  germany: "https://www.instagram.com/reel/C9a0T6pI1Bj/",
  interview: "https://www.instagram.com/reel/C-ODxN1o88G/",
  jamaicaHouse: "https://www.instagram.com/reel/C-P7kg8opeG/",
  podcastClip: "https://www.instagram.com/reel/C8nWWa8uHA5/",
};
const WorkLink = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground transition-colors">{children}<span className="sr-only"> (opens Instagram in a new tab)</span></a>;

const booking = "https://calendly.com/vanrielmedia/strategy-call";
const serviceLayers = [
  {
    title: "Consulting",
    description: "We bring a marketing view and a deep understanding of sport to the decisions that come before production.",
    services: [
      ["Campaign strategy", "Event and audience strategy, destination positioning, and a clear recommendation on what to build around the event and what not to spend on."],
    ],
  },
  {
    title: "Managed delivery",
    description: "Once the direction is agreed, we develop the concept and manage the work end to end, bringing in production specialists and on-camera talent to execute.",
    services: [
      ["Campaign production", "Concept and creative development, with production coordination from the brief through final delivery. The format follows the destination’s opportunity and the audience it needs to reach."],
      ["Distribution planning", "A publishing plan for the destination’s channels and partners, with any additional distribution scoped around the audience and the event."],
      ["Performance reporting", "An agreed measurement plan and a final report showing what the work reached, how it performed against the objectives, and what to carry forward."],
    ],
  },
];
const CampaignButton = () => <Button variant="hero" size="lg" asChild><a href={booking} target="_blank" rel="noopener noreferrer">Discuss a campaign</a></Button>;

export default function Index() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash]);
  return <main className="grain-overlay">
    <Helmet>
      <title>Vanriel Media | Sports-led Destination Marketing</title>
      <meta name="description" content="Event strategy, concept development and managed delivery for tourism boards, visitor bureaus, city sports commissions and hospitality brands." />
      <meta property="og:title" content="Vanriel Media | Sports-led Destination Marketing" />
      <meta property="og:description" content="We help destinations turn an upcoming sporting event into visitors, attention and a reason to return." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://vanrielmedia.com/" />
      <meta property="og:image" content="https://vanrielmedia.com/social-preview.jpg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:alt" content="Vanriel Media. Sport brings the audience. We bring your destination into the story." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://vanrielmedia.com/social-preview.jpg" />
      <meta name="twitter:image:alt" content="Vanriel Media. Sport brings the audience. We bring your destination into the story." />
    </Helmet>
    <section className="hero-scene min-h-[85vh] flex items-center border-b border-border">
      <div className="hero-image" aria-hidden="true"><img src={destinationImg} alt="" fetchPriority="high" width="1042" height="1444" /></div>
      <div className="hero-lines" aria-hidden="true" />
      <div className="container mx-auto px-6 pt-40 pb-24 relative z-10">
        <SectionReveal>
          <p className="section-label mb-8">Sports. Culture. Destination.</p>
          <h1 className="display-heading text-[clamp(2.5rem,7vw,6.5rem)] max-w-5xl mb-8">Sport brings the audience.<br /><span className="hero-emphasis">We bring your destination into the story.</span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">We help destinations with a sporting event coming to their city turn that event into visitors, attention and a reason to return, through strategy, concept development and managed delivery.</p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6"><CampaignButton /><a href="#work" className="underline underline-offset-4">Explore our JTB campaign</a></div>
        </SectionReveal>
      </div>
    </section>
    <section className="opportunity-section py-24 border-b border-border">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <p className="section-label mb-4">The opportunity</p>
          <h2 className="font-display font-black text-4xl md:text-5xl mb-6 max-w-3xl">The event brings attention. Who connects it to your city?</h2>
          <p className="text-muted-foreground max-w-3xl leading-relaxed mb-6">Your city wins the bid or puts an event on the calendar, and the attention arrives. People follow the athletes, watch the competition and talk about what happened, but much of that attention passes without giving them a reason to explore the place hosting it, plan a visit or come back.</p>
          <p className="text-muted-foreground max-w-3xl leading-relaxed">Tourism teams know the destination, while sports teams know the event. Too often, nobody owns the connection between the two, so the destination falls back on the same promotion it would run at any other time. Vanriel sits between sport and destination marketing, helping you decide what this particular event makes possible and how to deliver it.</p>
        </SectionReveal>
      </div>
    </section>
    <section id="services" className="services-section py-24 scroll-mt-20">
      <div className="container mx-auto px-6">
        <SectionReveal><p className="section-label mb-4">The offering</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">From the idea to the final report.</h2><p className="text-muted-foreground max-w-2xl leading-relaxed mb-12">For tourism boards, visitor bureaus, city sports commissions and hospitality brands with an event coming to their city, of any size, anywhere. We help you work out how the event can serve your destination, then manage the people and work needed to make it happen.</p></SectionReveal>
        <div className="grid md:grid-cols-2 gap-8">{serviceLayers.map((layer)=><SectionReveal key={layer.title} className="service-panel">
          <div className="service-panel-inner">
            <h3 className="font-display font-bold text-2xl mb-3">{layer.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">{layer.description}</p>
            <div className="space-y-8 service-details">{layer.services.map(([title, description])=><div key={title}>
              <h4 className="font-display font-bold text-xl mb-3">{title}</h4>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>)}</div>
          </div>
        </SectionReveal>)}</div>
        <SectionReveal>
          <div id="assessment" className="assessment-panel mt-16 scroll-mt-24">
            <p className="section-label mb-4">Start with one event</p>
            <h3 className="font-display font-bold text-3xl mb-6">Event assessment and concept plan</h3>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mb-6">A fixed-scope assessment of one upcoming event gives your team a defined first piece of work to approve. We look at the event, the people following it and your destination’s goals, then recommend where to focus before you commit to delivery.</p>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mb-8">You receive a written assessment and concept plan covering the audience to reach, how to position the destination around the event, recommended deliverables, what not to spend on, and how success would be measured. The plan gives your board a concrete basis for deciding what to take forward; managed delivery can follow as a separately scoped engagement.</p>
            <a href="#contact" className="underline underline-offset-4">Discuss an assessment for your upcoming event</a>
          </div>
        </SectionReveal>
      </div>
    </section>
    <section id="work" className="work-section py-24 bg-card border-y border-border scroll-mt-20">
      <div className="container mx-auto px-6">
        <SectionReveal><p className="section-label mb-4">Featured engagement</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">Jamaica Tourist Board</h2><p className="text-xl max-w-3xl leading-relaxed mb-12">One campaign across three countries, connecting Jamaica’s athletic story with its culture and tourism experiences through a different sporting moment in each place.</p></SectionReveal>
        <SectionReveal>
          <div className="case-brief max-w-3xl mb-12">
            <h3 className="font-display font-bold text-2xl mb-4">The brief</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">Connect the attention around Jamaican athletics in the lead-up to and during the 2024 Olympics with Jamaica as a destination, giving people following the sport a way into its culture, places and experiences.</p>
            <h3 className="font-display font-bold text-2xl mb-4">The idea</h3>
            <p className="text-muted-foreground leading-relaxed">Follow the sporting story from Kingston to Olympic preparations in Germany and on to Jamaica House in Paris. Each moment called for a different way to bring the destination into the story: conversations at home, the food and community surrounding the athletes abroad, and a Jamaican experience during the Games.</p>
          </div>
        </SectionReveal>
        <div className="grid md:grid-cols-3 gap-8">{[
          ["Kingston", "Alongside the national championships, Roots & Records brought guests into conversations about sport and culture. The podcast gave the campaign a setting in Jamaica itself, connecting the competition with the people and stories behind it."],
          ["Germany", "As athletes prepared for the Olympics in Germany, the campaign followed their sporting preparations alongside the Jamaican food and community experience, carrying the destination story beyond the competition itself."],
          ["Paris", "During the Games, Jamaica House in Paris became the setting for video work showing the Jamaican experience, connecting the attention on the athletes with the culture and hospitality around them."],
        ].map(([title,desc])=><SectionReveal key={title} className="moment-panel"><h3 className="font-display font-bold text-2xl mb-4">{title}</h3><p className="text-muted-foreground leading-relaxed">{desc}</p></SectionReveal>)}</div>
        <div className="campaign-gallery grid md:grid-cols-2 gap-8 mt-12">
          <figure>
            <a href={campaignLinks.interview} target="_blank" rel="noopener noreferrer" aria-label="Watch the Paris interview on Instagram" className="block"><img src="/campaign-paris-interview.webp" alt="Fitzroy Dunkley interviewing a supporter wearing Saint Lucia colours outside a Paris 2024 venue" loading="lazy" width="716" height="1196" className="w-full aspect-[3/4] object-cover rounded-sm" /></a>
            <figcaption className="text-sm text-muted-foreground mt-3">Conversations with the people following the sport in Paris. <WorkLink href={campaignLinks.interview}>Watch the interview</WorkLink></figcaption>
          </figure>
          <figure>
            <a href={campaignLinks.germany} target="_blank" rel="noopener noreferrer" aria-label="Watch the Germany reel on Instagram" className="block"><img src="/campaign-trackside-interview.webp" alt="Fitzroy Dunkley holding a microphone for a spectator in a Jamaica shirt beside an athletics track" loading="lazy" width="716" height="1196" className="w-full aspect-[3/4] object-cover object-[50%_65%] rounded-sm" /></a>
            <figcaption className="text-sm text-muted-foreground mt-3">Sport, food and community, captured beside the track in Germany. <WorkLink href={campaignLinks.germany}>Watch the Germany reel</WorkLink></figcaption>
          </figure>
          <figure className="md:col-span-2">
            <img src={podcastImg} alt="Fitzroy Dunkley hosting a seated podcast conversation with two guests holding microphones" loading="lazy" width="1086" height="724" className="w-full aspect-[3/2] md:aspect-[2/1] max-h-[32rem] object-cover rounded-sm" />
            <figcaption className="text-sm text-muted-foreground mt-3">Roots &amp; Records: original conversations connecting sport and culture. <WorkLink href={campaignLinks.podcastClip}>Watch a podcast clip</WorkLink></figcaption>
          </figure>
        </div>
        <SectionReveal>
          <p className="text-muted-foreground leading-relaxed mt-12 max-w-3xl"><span className="font-semibold text-foreground">Vanriel’s role:</span> concept, creative development, production coordination and delivery across all three moments, including hosting and coordinating the work needed to bring the campaign to life.</p>
          <div className="results-panel mt-12">
            <p className="section-label mb-4">Reported campaign results</p>
            <p className="text-muted-foreground mb-8">June 23 to August 15, 2024</p>
            <dl className="grid sm:grid-cols-2 gap-8 mb-8">
              <div><dt className="text-muted-foreground mb-2">Video views</dt><dd className="font-display font-bold text-4xl">4.55 million</dd></div>
              <div><dt className="text-muted-foreground mb-2">Impressions</dt><dd className="font-display font-bold text-4xl">34.6 million</dd></div>
            </dl>
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">Reported across YouTube, Instagram, Facebook and X. The audience was concentrated in the United States, United Kingdom, Kenya, South Africa and India, with London, New York, Houston, Toronto and Nairobi the top cities.</p>
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">The campaign also recorded 1,090 link clicks, with 141 email sign-ups generated through the Roots &amp; Records podcast giveaways.</p>
            <div className="border-t border-border pt-6 space-y-4 text-muted-foreground leading-relaxed">
              <h3 className="font-display font-bold text-xl text-foreground">Watch the work</h3>
              <ul className="grid sm:grid-cols-2 gap-4" aria-label="Campaign videos on Instagram">
                <li><WorkLink href={campaignLinks.germany}>Germany: sport, food and community</WorkLink></li>
                <li><WorkLink href={campaignLinks.interview}>Paris: a conversation with a sports fan</WorkLink></li>
                <li><WorkLink href={campaignLinks.jamaicaHouse}>Jamaica House in Paris</WorkLink></li>
                <li><WorkLink href={campaignLinks.podcastClip}>Roots &amp; Records: podcast clip</WorkLink></li>
              </ul>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
    <section id="about" className="founder-section py-24 scroll-mt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <img src={founderImg} loading="lazy" alt="Fitzroy Dunkley, founder of Vanriel Media" className="founder-portrait w-full aspect-[4/5] object-cover grayscale" />
        <SectionReveal><p className="section-label mb-4">Led by Fitzroy Dunkley</p><h2 className="font-display font-black text-4xl mb-6">Sports experience.<br />A business perspective.</h2><p className="text-muted-foreground leading-relaxed mb-6">An Olympic silver medalist for Jamaica, former professional athlete and consultant, Fitzroy combines firsthand sports experience with media production, audience development and project execution.</p><p className="text-muted-foreground leading-relaxed">He leads the campaign from concept through delivery, bringing together production specialists and on-camera talent around the brief. Each engagement is scoped to the audience, channels and outcomes that matter to the client.</p><p className="text-muted-foreground leading-relaxed mt-6">The audience he has built is evidence that he understands how sports audiences think; clients buy that judgment and his ability to deliver, rather than access to his channels.</p></SectionReveal>
      </div>
    </section>
    <section id="contact" className="contact-section py-24 border-t border-border bg-card scroll-mt-20"><div className="container mx-auto px-6"><SectionReveal><p className="section-label mb-4">Start a conversation</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">What’s your next sporting moment?</h2><p className="text-muted-foreground leading-relaxed max-w-xl mb-8">Have a sporting event on the calendar? Ask for an event assessment and concept plan. Tell us the event, the city, the date and what you want it to do for your destination, and we’ll discuss a fixed scope for the assessment and what you’ll receive before any managed delivery begins.</p><div className="flex flex-col sm:flex-row items-start sm:items-center gap-6"><CampaignButton /><a href="mailto:vanrielmedia@gmail.com" className="underline underline-offset-4 break-all">vanrielmedia@gmail.com</a></div></SectionReveal></div></section>
  </main>;
}
