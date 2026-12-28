export type DatabaseProvider = "unconfigured" | "supabase" | "firebase";

export interface DatabaseConfig {
  provider: DatabaseProvider;
  isConfigured: boolean;
}

export function getDatabaseConfig(): DatabaseConfig {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return { provider: "supabase", isConfigured: true };
  }

  if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return { provider: "firebase", isConfigured: true };
  }

  return { provider: "unconfigured", isConfigured: false };
}
