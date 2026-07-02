import auditLogRepository from "../database/repositories/AuditLogRepository";
import { AuditLogDTO, AuditLogMapper } from "../core/dtos/AuditLogDTO";
import { IAuditLogService } from "./interfaces/IAuditLogService";

export class AuditLogService implements IAuditLogService {
  async getAll(): Promise<AuditLogDTO[]> {
    const results = await auditLogRepository.getAll();
    return AuditLogMapper.toDTOList(results);
  }

  async getByEntity(entityName: string, entityId: string): Promise<AuditLogDTO[]> {
    const results = await auditLogRepository.getByEntity(entityName, entityId);
    return AuditLogMapper.toDTOList(results);
  }

  async add(entityName: string, entityId: string, action: string, oldValues: string | null, newValues: string | null, changedBy: string): Promise<void> {
    await auditLogRepository.add({
      EntityName: entityName,
      EntityId: entityId,
      Action: action,
      OldValues: oldValues,
      NewValues: newValues,
      ChangedBy: changedBy,
    });
  }
}

export default new AuditLogService();
