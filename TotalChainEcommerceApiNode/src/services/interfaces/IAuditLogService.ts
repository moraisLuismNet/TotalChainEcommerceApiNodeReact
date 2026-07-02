import { AuditLogDTO } from "../../core/dtos/AuditLogDTO";

export interface IAuditLogService {
  getAll(): Promise<AuditLogDTO[]>;
  getByEntity(entityName: string, entityId: string): Promise<AuditLogDTO[]>;
  add(entityName: string, entityId: string, action: string, oldValues: string | null, newValues: string | null, changedBy: string): Promise<void>;
}
