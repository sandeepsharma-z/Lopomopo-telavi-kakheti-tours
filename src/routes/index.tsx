import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { HeroSlider } from "@/components/site/HeroSlider";
import { VideoSection } from "@/components/site/VideoSection";
import { Intro } from "@/components/site/Intro";
import { DestinationsMarquee } from "@/components/site/DestinationsMarquee";
import { FeaturesSection } from "@/components/site/FeaturesSection";
import { Parallax } from "@/components/site/Parallax";
import { Tours } from "@/components/site/Tours";
import { Vehicles } from "@/components/site/Vehicles";
import { Timeline } from "@/components/site/Timeline";
import { Destinations } from "@/components/site/Destinations";
import { VideosGrid } from "@/components/site/VideosGrid";
import { Trust } from "@/components/site/Trust";
import { BookingCTA } from "@/components/site/BookingCTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lopomopo Telavi Kakheti Tours — Premium Travel Experience in Georgia" },
      { name: "description", content: "Lopomopo Telavi Kakheti Tours - Experience premium tours and car rental services throughout Georgia. Discover Kakheti wine region, Tbilisi, and beyond." },
      { property: "og:title", content: "Lopomopo Telavi Kakheti Tours — Georgia Travel & Car Rental" },
      { property: "og:description", content: "Explore Georgia with Lopomopo Telavi Kakheti Tours - your premier choice for unforgettable travel experiences and car rental services." },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <VideoSection />
      <Intro />
      <DestinationsMarquee />
      <FeaturesSection />
      <Parallax />
      <Tours />
      <Vehicles />
      <Timeline />
      <Destinations />
      <VideosGrid />
      <Trust />
      <BookingCTA />
      <Footer />
    </main>
  );
}
