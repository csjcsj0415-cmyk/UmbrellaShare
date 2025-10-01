import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import RentalForm from "@/components/RentalForm";
import AdvertiserSection from "@/components/AdvertiserSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <BenefitsSection />
      <RentalForm />
      <AdvertiserSection />
      <Footer />
    </div>
  );
}
