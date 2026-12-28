import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/30 p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>I-SAY Admin Sign-In</CardTitle>
          <CardDescription>
            Authentication UI lives in the <code>(auth)</code> route group without the dashboard sidebar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/"
            className="text-sm font-medium text-primary hover:underline"
          >
            ← Back to Dashboard Overview
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
