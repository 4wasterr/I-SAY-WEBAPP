import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard — Isay Admin",
  description: "Overview of school boxes, sign library reviews, and recent activity on Isay.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
