import HeroSection from "@/components/home/HeroSection";
import PrecisionInMotionSection from "@/components/home/PrecisionInMotionSection";
import TrustedPartnersSection from "@/components/home/TrustedPartnersSection";
import ManufacturingHighlights from "@/components/home/ManufacturingHighlights";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import CapacitySection from "@/components/home/CapacitySection";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessSection from "@/components/home/ProcessSection";
import QualitySection from "@/components/home/QualitySection";
import BusinessSolutionsSection from "@/components/home/BusinessSolutionsSection";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PrecisionInMotionSection />
      <TrustedPartnersSection />
      <ManufacturingHighlights />
      <CapabilitiesSection />
      <CapacitySection />
      <IndustriesSection />
      <ProcessSection />
      <QualitySection />
      <BusinessSolutionsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
