import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin Privilege Activity Log</h1>
        <p className="text-sm text-muted-foreground">
          Audit trail of every role change, account update, course edit, and ASL alias update.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Audit Events</CardTitle>
          <CardDescription>
            Backed by <code>/api/audit</code> and <code>src/features/audit/service.ts</code>.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
