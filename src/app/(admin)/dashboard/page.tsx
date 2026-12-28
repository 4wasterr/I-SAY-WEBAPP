import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard — I-SAY Admin",
  description:
    "Overview of school boxes, sign library reviews, and recent activity on I-SAY.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
