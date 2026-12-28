import { createCourseSchema } from "@/features/courses/schema";
import { recordAdminAction } from "@/features/audit/service";

export async function GET() {
  return Response.json({
    courses: [],
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = createCourseSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const course = {
    id: crypto.randomUUID(),
    ...parsed.data,
    subject: "Basic English" as const,
    ageRange: "9-13" as const,
    createdAt: new Date().toISOString(),
  };

  recordAdminAction({
    adminId: "system-admin",
    action: "course.created",
    targetType: "course",
    targetId: course.id,
    details: `Created course ${course.courseCode} - ${course.title}`,
  });

  return Response.json({ course }, { status: 201 });
}
