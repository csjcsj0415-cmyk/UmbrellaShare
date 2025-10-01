import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function RentalForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    rentalDate: "",
    returnDate: "",
    name: "",
    email: "",
    department: "",
    studentId: "",
    phone: "",
  });

  const rentalMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/rentals', data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "신청이 완료되었습니다!",
        description: "우산 대여 신청이 성공적으로 접수되었습니다.",
      });
      
      setFormData({
        rentalDate: "",
        returnDate: "",
        name: "",
        email: "",
        department: "",
        studentId: "",
        phone: "",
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
    rentalMutation.mutate(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="rental-form" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            우산 대여 신청
          </h2>
          <p className="text-center text-muted-foreground mb-8">
            필요한 정보를 입력하고 우산을 대여하세요
          </p>
          
          <Card>
            <CardHeader>
              <CardTitle>대여 정보 입력</CardTitle>
              <CardDescription>모든 항목을 정확히 입력해주세요</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rental-date">대여 날짜</Label>
                    <div className="relative">
                      <Input
                        id="rental-date"
                        type="date"
                        value={formData.rentalDate}
                        onChange={(e) => handleChange("rentalDate", e.target.value)}
                        required
                        data-testid="input-rental-date"
                      />
                      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="return-date">반납 날짜</Label>
                    <div className="relative">
                      <Input
                        id="return-date"
                        type="date"
                        value={formData.returnDate}
                        onChange={(e) => handleChange("returnDate", e.target.value)}
                        required
                        data-testid="input-return-date"
                      />
                      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">이름</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="홍길동"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    data-testid="input-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@kookmin.ac.kr"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="department">학과</Label>
                    <Input
                      id="department"
                      type="text"
                      placeholder="컴퓨터공학과"
                      value={formData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      required
                      data-testid="input-department"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="student-id">학번</Label>
                    <Input
                      id="student-id"
                      type="text"
                      placeholder="20230001"
                      value={formData.studentId}
                      onChange={(e) => handleChange("studentId", e.target.value)}
                      required
                      data-testid="input-student-id"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">전화번호</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                    data-testid="input-phone"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg" 
                  data-testid="button-submit-rental"
                  disabled={rentalMutation.isPending}
                >
                  {rentalMutation.isPending ? "제출 중..." : "대여 신청하기"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
