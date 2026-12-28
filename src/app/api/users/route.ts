import { createUserSchema } from "@/features/users/schema";
import { recordAdminAction } from "@/features/audit/service";

export async function GET() {
  return Response.json({
    users: [],
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = createUserSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const user = {
    id: crypto.randomUUID(),
    ...parsed.data,
    isActive: true,
    createdAt: new Date().toISOString(),
  };

  recordAdminAction({
    adminId: "system-admin",
    action: "user.created",
    targetType: "user",
    targetId: user.id,
    details: `Created ${user.role} account for ${user.email}`,
  });

  return Response.json({ user }, { status: 201 });
}
