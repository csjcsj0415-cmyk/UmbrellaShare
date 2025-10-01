import { Button } from "@/components/ui/button";
import { Umbrella } from "lucide-react";
import heroImage from "@assets/generated_images/Campus_students_sharing_umbrellas_ecdc4d84.png";

export default function HeroSection() {
  const scrollToRentalForm = () => {
    const rentalForm = document.getElementById('rental-form');
    rentalForm?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-primary/20 backdrop-blur-sm p-4 rounded-full">
            <Umbrella className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          비 올 때 우산 없어도 OK!
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          광고로 무료 이용하는 친환경 캠퍼스 우산 공유 서비스
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 border-primary-border"
            onClick={scrollToRentalForm}
            data-testid="button-rental-start"
          >
            지금 바로 대여하기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            onClick={() => {
              const advertiser = document.getElementById('advertiser-section');
              advertiser?.scrollIntoView({ behavior: 'smooth' });
            }}
            data-testid="button-advertiser-info"
          >
            광고주 되기
          </Button>
        </div>
      </div>
    </section>
  );
}
