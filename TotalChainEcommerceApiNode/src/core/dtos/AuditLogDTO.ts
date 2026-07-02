export interface AuditLogDTO {
  Id: number;
  EntityName: string;
  EntityId: string;
  Action: string;
  OldValues?: string | null;
  NewValues?: string | null;
  ChangedBy: string;
  ChangedAt: Date;
}

export class AuditLogMapper {
  static toDTO(log: any): AuditLogDTO {
    return {
      Id: log.Id,
      EntityName: log.EntityName,
      EntityId: log.EntityId,
      Action: log.Action,
      OldValues: log.OldValues || null,
      NewValues: log.NewValues || null,
      ChangedBy: log.ChangedBy,
      ChangedAt: log.ChangedAt,
    };
  }

  static toDTOList(logs: any[]): AuditLogDTO[] {
    return logs.map((l) => this.toDTO(l));
  }
}
