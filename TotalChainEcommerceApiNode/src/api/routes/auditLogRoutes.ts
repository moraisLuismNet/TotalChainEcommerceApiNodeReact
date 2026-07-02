import express from "express";
const router = express.Router();
import auditLogController from "../controllers/auditLogController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/audit-logs:
 *   get:
 *     tags: [AuditLogs]
 *     summary: Get all audit logs (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Audit logs retrieved
 */
router.get("/", authMiddleware("Admin"), auditLogController.getAll);

/**
 * @openapi
 * /api/audit-logs/{entityName}/{entityId}:
 *   get:
 *     tags: [AuditLogs]
 *     summary: Get audit logs by entity (Admin)
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: entityName
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: entityId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Audit logs retrieved
 */
router.get("/:entityName/:entityId", authMiddleware("Admin"), auditLogController.getByEntity);

export default router;
