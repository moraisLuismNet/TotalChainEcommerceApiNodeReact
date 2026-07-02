import express from "express";
const router = express.Router();
import ordersController from "../controllers/ordersController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/orders:
 *   get:
 *     tags: [Orders]
 *     summary: Get all orders (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Orders retrieved
 */
router.get("/", authMiddleware("Admin"), ordersController.getAllOrders);

/**
 * @openapi
 * /api/orders/{email}:
 *   get:
 *     tags: [Orders]
 *     summary: Get orders by user email
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Orders retrieved
 */
router.get("/:email", authMiddleware(), ordersController.getOrders);

/**
 * @openapi
 * /api/orders/from-cart/{email}:
 *   post:
 *     tags: [Orders]
 *     summary: Create order from cart
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       201:
 *         description: Order created from cart
 */
router.post("/from-cart/:email", authMiddleware(), ordersController.createOrderFromCart);

/**
 * @openapi
 * /api/orders/cancel/{id}:
 *   post:
 *     tags: [Orders]
 *     summary: Cancel an order
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Order cancelled
 */
router.post("/cancel/:id", authMiddleware(), ordersController.cancelOrder);

export default router;
