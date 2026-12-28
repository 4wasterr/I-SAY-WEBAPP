import { z } from "zod";

export interface Course {
  id: string;
  courseCode: string;
  title: string;
  subject: "Basic English";
  ageRange: "9-13";
  instructorId: string;
  createdAt: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  studentId: string;
  totalTantos: number;
  enrolledAt: string;
}

export const createCourseSchema = z.object({
  courseCode: z.string().trim().min(2).max(24),
  title: z.string().trim().min(3).max(120),
  instructorId: z.string().min(1),
});

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
