import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IAuditLogAttributes {
  Id: number;
  EntityName: string;
  EntityId: string;
  Action: string;
  OldValues?: string | null;
  NewValues?: string | null;
  ChangedBy: string;
  ChangedAt: Date;
}

export interface IAuditLogCreationAttributes
  extends Optional<IAuditLogAttributes, "Id" | "ChangedAt" | "OldValues" | "NewValues"> {}

export class AuditLog
  extends Model<IAuditLogAttributes, IAuditLogCreationAttributes>
  implements IAuditLogAttributes
{
  public Id!: number;
  public EntityName!: string;
  public EntityId!: string;
  public Action!: string;
  public OldValues!: string | null;
  public NewValues!: string | null;
  public ChangedBy!: string;
  public ChangedAt!: Date;
}

AuditLog.init(
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    EntityName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    EntityId: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    Action: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    OldValues: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    NewValues: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ChangedBy: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    ChangedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "AuditLogs",
    timestamps: false,
  }
);

export const AuditLogModel = AuditLog;

export default AuditLog;
