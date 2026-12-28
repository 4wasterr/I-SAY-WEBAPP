import { z } from "zod";

export interface BoxDeviceConfig {
  deviceCode: string;
  label: string;
  status: "setup" | "ready" | "listening" | "signing" | "offline";
  lastSeenAt: string;
}

export interface SignAlias {
  id: string;
  phrase: string;
  signId: string;
  updatedBy: string;
  updatedAt: string;
}

export const createSignAliasSchema = z.object({
  phrase: z.string().trim().min(1).max(80),
  signId: z.string().trim().min(1).max(64),
});

export type CreateSignAliasInput = z.infer<typeof createSignAliasSchema>;
