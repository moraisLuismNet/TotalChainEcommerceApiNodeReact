import { AuditLog } from "../models/AuditLog";
import { IAuditLogRepository } from "./interfaces/IAuditLogRepository";
import { QueryTypes } from "sequelize";

export class AuditLogRepository implements IAuditLogRepository {
  async getAll(): Promise<AuditLog[]> {
    return await AuditLog.sequelize!.query(
      `SELECT * FROM "AuditLogs" ORDER BY "ChangedAt" DESC`,
      { type: QueryTypes.SELECT }
    );
  }

  async getByEntity(entityName: string, entityId: string): Promise<AuditLog[]> {
    return await AuditLog.sequelize!.query(
      `SELECT * FROM "AuditLogs" WHERE "EntityName" = :entityName AND "EntityId" = :entityId ORDER BY "ChangedAt" DESC`,
      { replacements: { entityName, entityId }, type: QueryTypes.SELECT }
    );
  }

  async add(auditLog: Partial<AuditLog>): Promise<AuditLog> {
    return await AuditLog.create(auditLog as any);
  }

  async save(): Promise<void> {
    // No-op in Sequelize
  }
}

export default new AuditLogRepository();
