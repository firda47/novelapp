import ContentSection from "@/src/components/views/overview/ContentSection";
import Features from "@/src/components/views/overview/Features";
import FooterSection from "@/src/components/views/overview/FooterSection";
import { HeroHeader } from "@/src/components/views/overview/HeroHeader";
import HeroSection from "@/src/components/views/overview/HeroSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Features />
      <ContentSection />
      {/* <CallToAction /> */}
    </>
  );
}
