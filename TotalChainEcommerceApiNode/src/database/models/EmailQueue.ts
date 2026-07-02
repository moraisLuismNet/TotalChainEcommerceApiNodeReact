import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface IEmailQueueAttributes {
  IdEmailQueue: number;
  ToEmail: string;
  Subject: string;
  Body: string;
  EmailType: string;
  ScheduledSendTime: Date;
  SentAt?: Date | null;
  ErrorMessage?: string | null;
  CreatedAt: Date;
  OrderId?: number | null;
}

export type EmailQueueCreationAttributes = Optional<IEmailQueueAttributes, "IdEmailQueue" | "SentAt" | "ErrorMessage" | "CreatedAt" | "OrderId">;

export class EmailQueue
  extends Model<IEmailQueueAttributes, EmailQueueCreationAttributes>
  implements IEmailQueueAttributes
{
  public IdEmailQueue!: number;
  public ToEmail!: string;
  public Subject!: string;
  public Body!: string;
  public EmailType!: string;
  public ScheduledSendTime!: Date;
  public SentAt!: Date | null;
  public ErrorMessage!: string | null;
  public CreatedAt!: Date;
  public OrderId!: number | null;
}

EmailQueue.init(
  {
    IdEmailQueue: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    ToEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { isEmail: true },
    },
    Subject: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    EmailType: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    ScheduledSendTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    SentAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    ErrorMessage: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      defaultValue: "",
    },
    CreatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    OrderId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "EmailQueues",
    timestamps: false,
    indexes: [
      { fields: ["SentAt", "ScheduledSendTime"] },
      { fields: ["CreatedAt"] },
    ],
  }
);

export const EmailQueueModel = EmailQueue;

export default EmailQueue;
