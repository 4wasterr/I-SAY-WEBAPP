import { z } from "zod";

export const userRoleSchema = z.enum(["admin", "instructor", "student"]);
export type UserRole = z.infer<typeof userRoleSchema>;

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export const createUserSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.email("Enter a valid email address"),
  role: userRoleSchema,
});

export const updateUserRoleSchema = z.object({
  userId: z.string().min(1),
  role: userRoleSchema,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
