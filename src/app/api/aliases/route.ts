import { createSignAliasSchema } from "@/features/aliases/schema";
import { recordAdminAction } from "@/features/audit/service";

export async function GET() {
  return Response.json({
    aliases: [],
    boxes: [],
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = createSignAliasSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const alias = {
    id: crypto.randomUUID(),
    ...parsed.data,
    updatedBy: "system-admin",
    updatedAt: new Date().toISOString(),
  };

  recordAdminAction({
    adminId: "system-admin",
    action: "alias.created",
    targetType: "alias",
    targetId: alias.id,
    details: `Mapped "${alias.phrase}" -> ${alias.signId}`,
  });

  return Response.json({ alias }, { status: 201 });
}
