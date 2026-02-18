import HeroSection from "@/components/HeroSection";
import ChallengeSection from "@/components/ChallengeSection";
import ServicesSection from "@/components/ServicesSection";
import AISection from "@/components/AISection";
import JourneySection from "@/components/JourneySection";
import CTASection from "@/components/CTASection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navbar />
    <main className="overflow-hidden pt-16">
      <HeroSection />
      <ChallengeSection />
      <ServicesSection />
      <AISection />
      <JourneySection />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Index;
