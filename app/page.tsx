import { About } from "@/components/About";
import { Awards } from "@/components/Awards";
import { BehindTheScenes } from "@/components/BehindTheScenes";
import { BreakfastWithChampions } from "@/components/BreakfastWithChampions";
import { CareerHighlights } from "@/components/CareerHighlights";
import { Commercials } from "@/components/Commercials";
import { Contact } from "@/components/Contact";
import { Filmography } from "@/components/Filmography";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Motion } from "@/components/Motion";
import { MusicVideos } from "@/components/MusicVideos";
import { Navigation } from "@/components/Navigation";
import { Photography } from "@/components/Photography";
import { Podcasts } from "@/components/Podcasts";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { VideoDialog } from "@/components/VideoDialog";
import { site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.profession,
  description: site.description,
  url: site.url,
  email: `mailto:${site.email}`,
};

export default function Home() {
  return (
    <>
      <a href="#work" className="label fixed left-4 top-0 z-[110] -translate-y-full bg-paper px-4 py-3 text-ink focus:translate-y-4">
        Skip to work
      </a>
      <Navigation />
      <main>
        <Hero />
        <SelectedWork />
        <CareerHighlights />
        <Filmography />
        <MusicVideos />
        <Commercials />
        <BreakfastWithChampions />
        <Podcasts />
        <Photography />
        <BehindTheScenes />
        <Awards />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <VideoDialog />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
