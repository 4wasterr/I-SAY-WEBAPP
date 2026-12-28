"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Award,
  BookOpen,
  Cpu,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/users", label: "Users & Privileges", icon: Users },
  { href: "/courses", label: "Basic English Courses", icon: BookOpen },
  { href: "/tracking", label: "Tantos & 2-Way Logs", icon: Award },
  { href: "/aliases", label: "I-SAY Box & Aliases", icon: Cpu },
  { href: "/audit", label: "Audit Log", icon: Activity },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-full flex-1 bg-muted/30 text-foreground">
      <aside className="hidden w-64 shrink-0 border-r bg-background md:flex md:flex-col">
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
          <span className="font-semibold tracking-tight">I-SAY Admin</span>
          <Badge variant="secondary" className="ml-auto">
            Ages 9–13
          </Badge>
        </div>

        <nav aria-label="Admin sections" className="flex flex-1 flex-col gap-1 p-3">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-3 text-xs text-muted-foreground">
          <Link href="/login" className="hover:text-foreground hover:underline">
            Admin Sign-In →
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b bg-background px-6">
          <p className="text-sm font-medium text-muted-foreground">
            I-SAY Inclusive Classroom Administration
          </p>
          <Badge variant="outline">Unified Full-Stack Next.js</Badge>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
