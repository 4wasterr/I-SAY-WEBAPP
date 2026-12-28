import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function TrackingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Behavior Tallies, Tantos & 2-Way Logs
        </h1>
        <p className="text-sm text-muted-foreground">
          Track positive classroom tallies, Tantos milestones, and student Agreements, Rejections, and Questions.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Participation & Communication Feed</CardTitle>
          <CardDescription>
            Backed by <code>/api/tracking</code>.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
