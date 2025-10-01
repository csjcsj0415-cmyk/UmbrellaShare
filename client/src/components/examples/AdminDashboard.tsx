import { useState } from "react";
import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  if (isLoggedOut) {
    return <div className="p-8 text-center">로그아웃 되었습니다.</div>;
  }

  return <AdminDashboard onLogout={() => setIsLoggedOut(true)} />;
}
