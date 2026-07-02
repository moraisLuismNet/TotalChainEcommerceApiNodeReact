import express from "express";
const router = express.Router();
import messagesController from "../controllers/messagesController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/messages:
 *   get:
 *     tags: [Messages]
 *     summary: Get all messages (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Messages retrieved
 *   post:
 *     tags: [Messages]
 *     summary: Send a message (Admin)
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [OrderId, PhoneNumber, CustomerName]
 *             properties:
 *               OrderId: { type: integer }
 *               PhoneNumber: { type: string }
 *               CustomerName: { type: string }
 *     responses:
 *       200:
 *         description: Message sent
 */
router.get("/", authMiddleware("Admin"), messagesController.getAllMessages);
router.post("/", authMiddleware("Admin"), messagesController.sendMessage);

/**
 * @openapi
 * /api/messages/link:
 *   post:
 *     tags: [Messages]
 *     summary: Get device linking QR (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Device linking info retrieved
 */
router.post("/link", authMiddleware("Admin"), messagesController.linkDevice);

/**
 * @openapi
 * /api/messages/session-status:
 *   get:
 *     tags: [Messages]
 *     summary: Get WhatsApp session status (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Session status retrieved
 */
router.get("/session-status", authMiddleware("Admin"), messagesController.getSessionStatus);

export default router;
