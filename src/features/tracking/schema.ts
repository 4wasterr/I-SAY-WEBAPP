import { z } from "zod";

export type StudentResponseType = "AGREE" | "REJECT" | "QUESTION";

export interface StudentResponse {
  id: string;
  courseId: string;
  studentId: string;
  type: StudentResponseType;
  category?: "Word Meaning" | "Lesson Question" | "Need Help";
  message: string;
  answered: boolean;
  createdAt: string;
}

export const behaviorTagSchema = z.enum([
  "Attentive",
  "Participated",
  "Asked a Question",
  "Completed Task",
  "Needs Help",
]);
export type BehaviorTag = z.infer<typeof behaviorTagSchema>;

export interface BehaviorTally {
  id: string;
  courseId: string;
  studentId: string;
  instructorId: string;
  behaviorTag: BehaviorTag;
  tantosAwarded: number;
  note?: string;
  createdAt: string;
}

export const createBehaviorTallySchema = z.object({
  courseId: z.string().min(1),
  studentId: z.string().min(1),
  behaviorTag: behaviorTagSchema,
  tantosAwarded: z.number().int().min(0).max(10),
  note: z.string().trim().max(200).optional(),
});

export type CreateBehaviorTallyInput = z.infer<typeof createBehaviorTallySchema>;
