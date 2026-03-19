"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for mock auth token
    const hasToken = document.cookie.includes("auth_token=");
    if (!hasToken) {
      toast.error("접근 권한이 없습니다.", { description: "로그인 페이지로 돌아갑니다." });
      router.push("/");
    } else {
      setLoading(false);
    }
  }, [router]);

  function handleLogout() {
    document.cookie = "auth_token=; path=/; max-age=0";
    toast("로그아웃 되었습니다.");
    router.replace("/");
  }

  if (loading) return null;

  return (
    <div className="flex min-h-svh items-center justify-center p-6 md:p-10 bg-muted/50">
      <Card className="w-full max-w-md mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl">대시보드</CardTitle>
          <CardDescription>
            성공적으로 로그인하셨습니다. 환영합니다!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-primary/10 rounded-md text-sm text-primary">
            이곳은 보호된 라우트(Protected Route) 예시 화면입니다. 
            실제 운영 환경에서는 미들웨어(Middleware) 또는 서버 사이드에서 세션을 검증해야 합니다.
          </div>
          <Button variant="destructive" onClick={handleLogout} className="w-full">
            로그아웃
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
