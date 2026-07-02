import express from "express";
const router = express.Router();
import mailsController from "../controllers/mailsController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/mails:
 *   get:
 *     tags: [Mails]
 *     summary: Get all mails
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Mails retrieved
 */
router.get("/", authMiddleware(), mailsController.getAllMails);

/**
 * @openapi
 * /api/mails:
 *   post:
 *     tags: [Mails]
 *     summary: Send an email
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [to, subject, body]
 *             properties:
 *               to: { type: string }
 *               subject: { type: string }
 *               body: { type: string }
 *     responses:
 *       200:
 *         description: Email sent
 */
router.post("/", authMiddleware(), mailsController.sendMail);

export default router;
