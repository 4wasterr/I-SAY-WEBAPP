export interface AdminAuditLog {
  id: string;
  adminId: string;
  action: string;
  targetType: "user" | "role" | "course" | "alias" | "box";
  targetId: string;
  details?: string;
  timestamp: string;
}

const auditLogBuffer: AdminAuditLog[] = [];

export function recordAdminAction(
  entry: Omit<AdminAuditLog, "id" | "timestamp">
): AdminAuditLog {
  const created: AdminAuditLog = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };

  auditLogBuffer.unshift(created);
  return created;
}

export function listAuditLogs(): AdminAuditLog[] {
  return [...auditLogBuffer];
}
