import app from "./app";
import { sequelize, setupAssociations } from "./database/models/index";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./core/config/swagger";
import emailWorker from "./services/emailWorker";
import notificationWorker from "./services/notificationWorker";
import { errorMiddleware } from "./api/middleware/errorMiddleware";
import { rateLimitMiddleware } from "./api/middleware/rateLimitMiddleware";

const PORT = process.env.PORT || 3000;

async function main() {
  app.use(rateLimitMiddleware);

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use(errorMiddleware);

  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    setupAssociations();
    console.log("Model associations set up successfully");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }

  emailWorker.start();
  notificationWorker.start();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
  });
}

main();
