import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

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
          <div className="p-4 bg-primary/10 rounded-md text-sm text-primary break-all">
            현재 로그인된 이메일: <br className="md:hidden" /><strong>{user.email}</strong>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="destructive" type="submit" className="w-full">
              로그아웃
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
