import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Megaphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import advertiserImage from "@assets/generated_images/Umbrella_with_advertising_example_8e3d85bb.png";

export default function AdvertiserSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: "",
    representative: "",
    phone: "",
    email: "",
  });

  const advertiserMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/advertisers', data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "광고 신청이 완료되었습니다!",
        description: "담당자가 곧 연락드리겠습니다.",
      });
      
      setFormData({
        companyName: "",
        representative: "",
        phone: "",
        email: "",
      });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "신청 실패",
        description: error.message || "신청 중 오류가 발생했습니다.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    advertiserMutation.mutate(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="advertiser-section" className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-primary/10 p-3 rounded-full mb-4">
            <Megaphone className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            우산에 광고를 싣고, 캠퍼스를 누비세요
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            재활용 및 재사용 우산에 광고를 넣음으로서 무료 공유 우산 서비스를 시작합니다. 
            도둑맞을 걱정도 없고, 학생들에게 실질적인 도움을 주는 광고를 할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>광고주 신청</CardTitle>
                <CardDescription>
                  캠퍼스 광고의 새로운 방법을 경험해보세요
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company-name">기업명</Label>
                    <Input
                      id="company-name"
                      type="text"
                      placeholder="주식회사 유니버슈룹"
                      value={formData.companyName}
                      onChange={(e) => handleChange("companyName", e.target.value)}
                      required
                      data-testid="input-company-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="representative">대표자명</Label>
                    <Input
                      id="representative"
                      type="text"
                      placeholder="홍길동"
                      value={formData.representative}
                      onChange={(e) => handleChange("representative", e.target.value)}
                      required
                      data-testid="input-representative"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ad-phone">전화번호</Label>
                    <Input
                      id="ad-phone"
                      type="tel"
                      placeholder="02-1234-5678"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                      data-testid="input-ad-phone"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ad-email">이메일</Label>
                    <Input
                      id="ad-email"
                      type="email"
                      placeholder="contact@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      data-testid="input-ad-email"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg" 
                    data-testid="button-submit-advertiser"
                    disabled={advertiserMutation.isPending}
                  >
                    {advertiserMutation.isPending ? "제출 중..." : "광고 신청하기"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 lg:order-2">
            <img 
              src={advertiserImage} 
              alt="광고가 있는 우산 예시" 
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
