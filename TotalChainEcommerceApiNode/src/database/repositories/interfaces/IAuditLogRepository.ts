import { AuditLog } from "../../models/AuditLog";

export interface IAuditLogRepository {
  getAll(): Promise<AuditLog[]>;
  getByEntity(entityName: string, entityId: string): Promise<AuditLog[]>;
  add(auditLog: Partial<AuditLog>): Promise<AuditLog>;
  save(): Promise<void>;
}
