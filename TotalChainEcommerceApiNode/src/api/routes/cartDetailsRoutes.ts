import express from "express";
const router = express.Router();
import cartDetailsController from "../controllers/cartDetailsController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/cart-details/{email}:
 *   get:
 *     tags: [CartDetails]
 *     summary: Get cart details by user email
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart details retrieved
 */
router.get("/:email", authMiddleware(), cartDetailsController.getCartDetails);

/**
 * @openapi
 * /api/cart-details/add/{email}:
 *   post:
 *     tags: [CartDetails]
 *     summary: Add product to cart
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [ProductId, Amount, Price]
 *             properties:
 *               ProductId: { type: string }
 *               Amount: { type: integer }
 *               Price: { type: number }
 *     responses:
 *       200:
 *         description: Product added to cart
 */
router.post("/add/:email", authMiddleware(), cartDetailsController.addToCart);

/**
 * @openapi
 * /api/cart-details/remove/{email}/{productId}:
 *   post:
 *     tags: [CartDetails]
 *     summary: Remove product from cart
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: productId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product removed from cart
 */
router.post("/remove/:email/:productId", authMiddleware(), cartDetailsController.removeFromCart);

export default router;
