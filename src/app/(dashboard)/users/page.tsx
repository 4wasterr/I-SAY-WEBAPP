import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Users & Role Privileges</h1>
        <p className="text-sm text-muted-foreground">
          Create and manage Admin, Instructor, and Student accounts with server-enforced RBAC.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Role Directory</CardTitle>
          <CardDescription>
            Backed by <code>/api/users</code>, <code>src/features/users</code>, and{" "}
            <code>src/lib/permissions.ts</code>.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
