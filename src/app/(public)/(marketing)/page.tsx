import AboutSection from "@/components/landing-page/about-section";
import CTASection from "@/components/landing-page/cta-section";
import FeaturesSection from "@/components/landing-page/features-section";
import HeroSection from "@/components/landing-page/hero-section";
import RecentSessionsSection from "@/components/landing-page/recent-sessions";

export default function HomePage() {
  return (
    <>
      <HeroSection/>
      <FeaturesSection/>
      <AboutSection/>
      <RecentSessionsSection/>
      <CTASection/>
    </>
  );
}
