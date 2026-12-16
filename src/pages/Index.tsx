import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import founderImg from "@/assets/founder.jpg";
import destinationImg from "@/assets/jtb-destination.jpg";
import podcastImg from "@/assets/jtb-podcast.jpg";

const booking = "https://calendly.com/vanrielmedia/strategy-call";
const services = [
  ["01", "Campaign strategy", "A clear audience, objective and creative concept connecting your destination to a sporting occasion."],
  ["02", "Content production", "Video, photography and interviews that bring local culture, hospitality and visitor experiences into the story."],
  ["03", "Distribution planning", "A coordinated publishing plan for your channels and partners, with creator distribution or paid promotion scoped to the campaign."],
  ["04", "Performance reporting", "An agreed measurement plan and a campaign review showing what reached your audience and what to improve."],
];
const CampaignButton = () => <Button variant="hero" size="lg" asChild><a href={booking} target="_blank" rel="noopener noreferrer">Discuss a campaign</a></Button>;

export default function Index() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash]);
  return <main className="grain-overlay">
    <Helmet>
      <title>Vanriel Media | Sports-led Destination Marketing</title>
      <meta name="description" content="Sports-led marketing campaigns for destinations and hospitality brands. Strategy, content production, distribution planning and reporting, led by Fitzroy Dunkley." />
      <meta property="og:title" content="Vanriel Media | Sports-led Destination Marketing" />
      <meta property="og:description" content="We connect sport with local culture, hospitality and reasons to visit." />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
    </Helmet>
    <section className="min-h-[85vh] flex items-center border-b border-border">
      <div className="container mx-auto px-6 pt-40 pb-24">
        <SectionReveal>
          <p className="section-label mb-8">Sports. Culture. Destination.</p>
          <h1 className="display-heading text-[clamp(2.5rem,7vw,6.5rem)] max-w-5xl mb-8">Sport brings the audience.<br />We bring your destination into the story.</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">We develop and deliver sports-led marketing campaigns for destinations and hospitality brands, connecting sport with local culture, places and experiences.</p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6"><CampaignButton /><a href="#work" className="underline underline-offset-4">Explore our JTB campaign</a></div>
        </SectionReveal>
      </div>
    </section>
    <section id="services" className="py-24 scroll-mt-20">
      <div className="container mx-auto px-6">
        <SectionReveal><p className="section-label mb-4">The offering</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">From the idea to the final report.</h2><p className="text-muted-foreground max-w-2xl leading-relaxed mb-12">For tourism boards, visitor bureaus, hotels and hospitality brands with a sporting moment to build around. We shape the campaign and coordinate the creative talent needed to deliver it.</p></SectionReveal>
        <div className="grid md:grid-cols-2 gap-8">{services.map(([num,title,desc])=><SectionReveal key={num}><div className="border-t border-border pt-6"><h3 className="font-display font-bold text-2xl mb-3">{title}</h3><p className="text-muted-foreground leading-relaxed">{desc}</p></div></SectionReveal>)}</div>
      </div>
    </section>
    <section id="work" className="py-24 bg-card border-y border-border scroll-mt-20">
      <div className="container mx-auto px-6">
        <SectionReveal><p className="section-label mb-4">Featured engagement</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">Jamaica Tourist Board</h2><p className="text-xl max-w-3xl leading-relaxed mb-12">A campaign connecting Jamaica’s athletic story with its culture and tourism experiences, from the national championships to the Paris Olympics in 2024.</p></SectionReveal>
        <div className="grid md:grid-cols-3 gap-8">{[
          ["Jamaica", "Created Roots & Records, a branded podcast featuring six guests, alongside coverage of the national championships."],
          ["Germany", "Covered Olympic preparations and captured Jamaican community and food experiences as part of the destination story."],
          ["Paris", "Produced video content showcasing Jamaica House and the Jamaican experience during the Olympics."],
        ].map(([title,desc])=><SectionReveal key={title}><h3 className="font-display font-bold text-2xl mb-4">{title}</h3><p className="text-muted-foreground leading-relaxed">{desc}</p></SectionReveal>)}</div>
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <figure>
            <img src={destinationImg} alt="Fitzroy Dunkley beside a Visit Jamaica banner at an outdoor athletics venue" loading="lazy" width="1086" height="724" className="w-full aspect-[3/2] object-cover rounded-sm" />
            <figcaption className="text-sm text-muted-foreground mt-3">Bringing destination branding into the sporting environment.</figcaption>
          </figure>
          <figure>
            <img src={podcastImg} alt="Fitzroy Dunkley hosting a seated podcast conversation with two guests holding microphones" loading="lazy" width="1086" height="724" className="w-full aspect-[3/2] object-cover rounded-sm" />
            <figcaption className="text-sm text-muted-foreground mt-3">Roots &amp; Records: original conversations connecting sport and culture.</figcaption>
          </figure>
        </div>
        <p className="text-sm text-muted-foreground mt-12">Our role: campaign concept, creative development, production coordination, hosting and content creation.</p>
      </div>
    </section>
    <section id="about" className="py-24 scroll-mt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <img src={founderImg} loading="lazy" alt="Fitzroy Dunkley, founder of Vanriel Media" className="w-full aspect-[4/5] object-cover grayscale" />
        <SectionReveal><p className="section-label mb-4">Led by Fitzroy Dunkley</p><h2 className="font-display font-black text-4xl mb-6">Sports experience.<br />A business perspective.</h2><p className="text-muted-foreground leading-relaxed mb-6">An Olympic silver medalist for Jamaica, former professional athlete and consultant, Fitzroy combines firsthand sports experience with media production, audience development and project execution.</p><p className="text-muted-foreground leading-relaxed">He leads the campaign from concept through delivery, bringing together production specialists and on-camera talent around the brief. Each engagement is scoped to the audience, channels and outcomes that matter to the client.</p></SectionReveal>
      </div>
    </section>
    <section id="contact" className="py-24 border-t border-border bg-card scroll-mt-20"><div className="container mx-auto px-6"><SectionReveal><p className="section-label mb-4">Start a conversation</p><h2 className="font-display font-black text-4xl md:text-5xl mb-6">What’s your next sporting moment?</h2><p className="text-muted-foreground leading-relaxed max-w-xl mb-8">Tell us what you want to promote, who you want to reach and when. We’ll discuss the campaign, scope and approach that fit your goals.</p><CampaignButton /></SectionReveal></div></section>
  </main>;
}
