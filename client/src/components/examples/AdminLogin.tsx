import { useState } from "react";
import AdminLogin from '../AdminLogin';
import { Toaster } from "@/components/ui/toaster";

export default function AdminLoginExample() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <div className="p-8 text-center">로그인 성공! 관리자 대시보드로 이동합니다.</div>;
  }

  return (
    <>
      <AdminLogin onLogin={() => setIsLoggedIn(true)} />
      <Toaster />
    </>
  );
}
