import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SECTIONS = [
  {
    title: "Users & Privileges",
    description: "Manage Admin, Instructor, and Student accounts and RBAC roles.",
    endpoint: "/api/users",
  },
  {
    title: "Basic English Courses",
    description: "Organize classroom rosters for Deaf and mute learners aged 9–13.",
    endpoint: "/api/courses",
  },
  {
    title: "Tantos & 2-Way Logs",
    description: "Review positive behavior tallies, Tantos rewards, and student Q&A.",
    endpoint: "/api/tracking",
  },
  {
    title: "I-SAY Box & ASL Aliases",
    description: "Configure paired output boxes and custom English-to-ASL sign mappings.",
    endpoint: "/api/aliases",
  },
] as const;

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">
          Monitor Basic English courses, role privileges, Tantos progress, and paired I-SAY boxes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <code className="rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                GET {section.endpoint}
              </code>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
