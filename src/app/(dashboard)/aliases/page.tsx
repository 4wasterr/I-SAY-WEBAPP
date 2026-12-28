import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AliasesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">I-SAY Box & ASL Aliases</h1>
        <p className="text-sm text-muted-foreground">
          Manage paired 6-character output box devices and custom English-to-ASL sign mappings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Custom Sign Dictionary</CardTitle>
          <CardDescription>
            Backed by <code>/api/aliases</code>.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
