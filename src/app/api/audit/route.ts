import { listAuditLogs } from "@/features/audit/service";

export async function GET() {
  return Response.json({
    logs: listAuditLogs(),
    timestamp: new Date().toISOString(),
  });
}
