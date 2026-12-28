import type { Metadata } from "next";
import { TeachersView } from "@/features/teachers/teachers-view";

export const metadata: Metadata = {
  title: "Teachers — I-SAY Admin",
  description:
    "Manage active instructors, classroom assignments, and pending invitations on I-SAY.",
};

export default function TeachersPage() {
  return <TeachersView />;
}
