import express from "express";
const router = express.Router();
import paymentController from "../controllers/paymentController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/payment/create-checkout-session:
 *   post:
 *     tags: [Payment]
 *     summary: Create Stripe checkout session
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, amount]
 *             properties:
 *               email: { type: string }
 *               amount: { type: number }
 *     responses:
 *       200:
 *         description: Checkout session created
 */
router.post("/create-checkout-session", authMiddleware(), paymentController.createCheckoutSession);

/**
 * @openapi
 * /api/payment/confirm:
 *   post:
 *     tags: [Payment]
 *     summary: Confirm payment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sessionId: { type: string }
 *     responses:
 *       200:
 *         description: Payment confirmed
 */
router.post("/confirm", paymentController.confirmPayment);

/**
 * @openapi
 * /api/payment/webhook:
 *   post:
 *     tags: [Payment]
 *     summary: Stripe webhook endpoint
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Webhook processed
 */
router.post("/webhook", paymentController.webhook);

export default router;
