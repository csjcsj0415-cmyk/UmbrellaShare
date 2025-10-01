import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Umbrella, Megaphone } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("rentals");

  // todo: remove mock functionality - replace with real data from API
  const mockRentals = [
    {
      id: 1,
      rentalDate: "2024-10-15",
      returnDate: "2024-10-20",
      name: "김철수",
      email: "kim@kookmin.ac.kr",
      department: "컴퓨터공학과",
      studentId: "20230001",
      phone: "010-1234-5678",
    },
  ];

  const mockAdvertisers = [
    {
      id: 1,
      companyName: "테크스타트업",
      representative: "이영희",
      phone: "02-1234-5678",
      email: "contact@techstartup.com",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Umbrella className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">유니버슈룹 관리자</h1>
              <p className="text-sm text-muted-foreground">관리자 대시보드</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="rentals" data-testid="tab-rentals">
              <Umbrella className="w-4 h-4 mr-2" />
              우산 대여 신청
            </TabsTrigger>
            <TabsTrigger value="advertisers" data-testid="tab-advertisers">
              <Megaphone className="w-4 h-4 mr-2" />
              광고주 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rentals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>우산 대여 신청 목록</CardTitle>
                <CardDescription>
                  제출된 우산 대여 신청을 확인하세요
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>대여날짜</TableHead>
                        <TableHead>반납날짜</TableHead>
                        <TableHead>이름</TableHead>
                        <TableHead>이메일</TableHead>
                        <TableHead>학과</TableHead>
                        <TableHead>학번</TableHead>
                        <TableHead>전화번호</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockRentals.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                            아직 신청 내역이 없습니다
                          </TableCell>
                        </TableRow>
                      ) : (
                        mockRentals.map((rental) => (
                          <TableRow key={rental.id} data-testid={`row-rental-${rental.id}`}>
                            <TableCell>{rental.rentalDate}</TableCell>
                            <TableCell>{rental.returnDate}</TableCell>
                            <TableCell>{rental.name}</TableCell>
                            <TableCell>{rental.email}</TableCell>
                            <TableCell>{rental.department}</TableCell>
                            <TableCell>{rental.studentId}</TableCell>
                            <TableCell>{rental.phone}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advertisers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>광고주 신청 목록</CardTitle>
                <CardDescription>
                  제출된 광고주 신청을 확인하세요
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>기업명</TableHead>
                        <TableHead>대표자명</TableHead>
                        <TableHead>전화번호</TableHead>
                        <TableHead>이메일</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockAdvertisers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                            아직 신청 내역이 없습니다
                          </TableCell>
                        </TableRow>
                      ) : (
                        mockAdvertisers.map((advertiser) => (
                          <TableRow key={advertiser.id} data-testid={`row-advertiser-${advertiser.id}`}>
                            <TableCell>{advertiser.companyName}</TableCell>
                            <TableCell>{advertiser.representative}</TableCell>
                            <TableCell>{advertiser.phone}</TableCell>
                            <TableCell>{advertiser.email}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
