import { Card } from "@/components/ui/card";
import { Umbrella, DollarSign, Leaf } from "lucide-react";

const benefits = [
  {
    icon: Umbrella,
    title: "비 올 때 우산 없어도 OK!",
    description: "캠퍼스 어디서든 우산을 빌려 사용하고 편한 곳에 반납하세요.",
  },
  {
    icon: DollarSign,
    title: "광고로 무료 이용!",
    description: "광고주의 지원으로 학생들은 완전 무료로 우산을 이용할 수 있어요.",
  },
  {
    icon: Leaf,
    title: "환경도 지키고 편리하게",
    description: "재활용 우산으로 환경을 보호하고 캠퍼스 생활을 더 편리하게 만들어요.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          왜 유니버슈룹을 이용해야 할까요?
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          학생들의 편의와 환경을 동시에 생각하는 스마트한 우산 공유 서비스
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-benefit-${index}`}
            >
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
