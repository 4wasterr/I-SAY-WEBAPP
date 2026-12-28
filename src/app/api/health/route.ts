import { getDatabaseConfig } from "@/lib/db";

export async function GET() {
  return Response.json({
    status: "ok",
    app: "isay-admin",
    database: getDatabaseConfig(),
    timestamp: new Date().toISOString(),
  });
}
