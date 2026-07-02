import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../core/config/database";

export interface INotificationQueueAttributes {
  NotificationQueueId: number;
  PhoneNumber: string;
  Message: string;
  OrderId: number;
  Status: string;
  RetryCount: number;
  ErrorMessage?: string | null;
  CreatedAt: Date;
  SentAt?: Date | null;
  ScheduledAt: Date;
  Order?: any;
}

export interface INotificationQueueCreationAttributes
  extends Optional<INotificationQueueAttributes, "NotificationQueueId" | "RetryCount" | "ErrorMessage" | "CreatedAt" | "SentAt"> {}

export class NotificationQueue
  extends Model<INotificationQueueAttributes, INotificationQueueCreationAttributes>
  implements INotificationQueueAttributes
{
  public NotificationQueueId!: number;
  public PhoneNumber!: string;
  public Message!: string;
  public OrderId!: number;
  public Status!: string;
  public RetryCount!: number;
  public ErrorMessage!: string | null;
  public CreatedAt!: Date;
  public SentAt!: Date | null;
  public ScheduledAt!: Date;
  public readonly Order?: any;
}

NotificationQueue.init(
  {
    NotificationQueueId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    PhoneNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    Message: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    OrderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Orders", key: "IdOrder" },
    },
    Status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Pending",
    },
    RetryCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    ErrorMessage: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    CreatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    SentAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    ScheduledAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "NotificationQueues",
    timestamps: false,
  }
);

export const NotificationQueueModel = NotificationQueue;

export default NotificationQueue;
