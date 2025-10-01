import { Umbrella } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Umbrella className="w-6 h-6" />
              <span className="text-xl font-bold">유니버슈룹</span>
            </div>
            <p className="text-background/80 text-sm">
              대학 캠퍼스를 위한 친환경 우산 공유 서비스
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">사업자 정보</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>사업자명: 유니버슈룹</li>
              <li>개인정보책임자: 최성준</li>
              <li>주소: 성북구 정릉로 77 국민대학교 N11 체육관</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">법적 고지</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#privacy" className="text-background/80 hover:text-background transition-colors">
                  개인정보처리방침
                </a>
              </li>
              <li>
                <a href="#terms" className="text-background/80 hover:text-background transition-colors">
                  이용약관
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/60">
          <p>&copy; 2024 유니버슈룹. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
