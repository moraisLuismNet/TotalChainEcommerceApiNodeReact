import swaggerJsdoc from "swagger-jsdoc";
import { version } from "../../../package.json";
import dotenv from "dotenv";

dotenv.config();

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: process.env.SWAGGER_TITLE || "TotalChainEcommerceApiNode",
      version,
      description:
        process.env.SWAGGER_DESCRIPTION ||
        "API documentation for the TotalChainEcommerceApiNode application",
      contact: {
        name: process.env.SWAGGER_CONTACT_NAME || "API Support",
        email:
          process.env.SWAGGER_CONTACT_EMAIL || "support@totalchain.com",
      },
    },
    servers: [
      {
        url: process.env.SWAGGER_SERVER_URL || "http://localhost:5000",
        description:
          process.env.SWAGGER_SERVER_DESCRIPTION || "Development server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Category: {
          type: "object",
          properties: {
            Id: { type: "string" },
            Name: { type: "string" },
            Description: { type: "string", nullable: true },
            IsActive: { type: "boolean" },
          },
        },
        SubCategory: {
          type: "object",
          properties: {
            Id: { type: "string" },
            Name: { type: "string" },
            Description: { type: "string", nullable: true },
            CategoryId: { type: "string" },
            IsActive: { type: "boolean" },
          },
        },
        Reference: {
          type: "object",
          properties: {
            Id: { type: "string" },
            Name: { type: "string" },
            Description: { type: "string", nullable: true },
            SubCategoryId: { type: "string" },
            IsActive: { type: "boolean" },
          },
        },
        Product: {
          type: "object",
          properties: {
            Id: { type: "string" },
            Code: { type: "string" },
            Name: { type: "string" },
            Description: { type: "string", nullable: true },
            ImageProduct: { type: "string", nullable: true },
            ReferenceId: { type: "string" },
            UnitPrice: { type: "number" },
            CostPrice: { type: "number" },
            MinStock: { type: "integer" },
            IsActive: { type: "boolean" },
          },
        },
        Stock: {
          type: "object",
          properties: {
            Id: { type: "string" },
            ProductId: { type: "string" },
            Quantity: { type: "integer" },
            Warehouse: { type: "string" },
          },
        },
        Cart: {
          type: "object",
          properties: {
            IdCart: { type: "integer" },
            UserEmail: { type: "string" },
            TotalPrice: { type: "number" },
            Enabled: { type: "boolean" },
          },
        },
        User: {
          type: "object",
          properties: {
            Email: { type: "string" },
            Name: { type: "string" },
            Role: { type: "string", enum: ["Admin", "User"] },
            CartId: { type: "integer", nullable: true },
          },
        },
        Order: {
          type: "object",
          properties: {
            IdOrder: { type: "integer" },
            OrderDate: { type: "string", format: "date-time" },
            PaymentMethod: { type: "string" },
            Total: { type: "number" },
            UserEmail: { type: "string" },
            CartId: { type: "integer" },
          },
        },
        OrderDetail: {
          type: "object",
          properties: {
            IdOrderDetail: { type: "integer" },
            OrderId: { type: "integer" },
            ProductId: { type: "string" },
            Amount: { type: "integer" },
            Price: { type: "number" },
          },
        },
        CartDetail: {
          type: "object",
          properties: {
            IdCartDetail: { type: "integer" },
            CartId: { type: "integer" },
            ProductId: { type: "string" },
            Amount: { type: "integer" },
            Price: { type: "number" },
          },
        },
        Kardex: {
          type: "object",
          properties: {
            Id: { type: "integer" },
            ProductId: { type: "string" },
            Date: { type: "string", format: "date-time" },
            MovementType: { type: "string" },
            Quantity: { type: "integer" },
            StockBefore: { type: "integer" },
            StockAfter: { type: "integer" },
          },
        },
        Shipment: {
          type: "object",
          properties: {
            Id: { type: "integer" },
            OrderId: { type: "integer" },
            TrackingNumber: { type: "string" },
            Status: { type: "string" },
            OriginAddress: { type: "string" },
            DestinationAddress: { type: "string" },
          },
        },
        AuditLog: {
          type: "object",
          properties: {
            Id: { type: "integer" },
            EntityName: { type: "string" },
            EntityId: { type: "string" },
            Action: { type: "string" },
            ChangedBy: { type: "string" },
            ChangedAt: { type: "string", format: "date-time" },
          },
        },
        EmailQueue: {
          type: "object",
          properties: {
            EmailQueueId: { type: "integer" },
            ToEmail: { type: "string" },
            Subject: { type: "string" },
            EmailType: { type: "string" },
            ScheduledSendTime: { type: "string", format: "date-time" },
          },
        },
        NotificationQueue: {
          type: "object",
          properties: {
            NotificationQueueId: { type: "integer" },
            PhoneNumber: { type: "string" },
            Message: { type: "string" },
            OrderId: { type: "integer" },
            Status: { type: "string" },
          },
        },
      },
    },
    security: [],
  },
  apis: ["./src/api/routes/*.ts", "./build/api/routes/*.js"],
};

const specs = swaggerJsdoc(options);

export default specs;
