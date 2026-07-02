import express from "express";
const router = express.Router();
import cartsController from "../controllers/cartsController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/carts:
 *   get:
 *     tags: [Carts]
 *     summary: Get all carts (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Carts retrieved
 */
router.get("/", authMiddleware("Admin"), cartsController.getAllCarts);

/**
 * @openapi
 * /api/carts/status/{email}:
 *   get:
 *     tags: [Carts]
 *     summary: Get cart status by user email
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart status retrieved
 */
router.get("/status/:email", authMiddleware(), cartsController.getCartStatus);

/**
 * @openapi
 * /api/carts/{email}:
 *   get:
 *     tags: [Carts]
 *     summary: Get cart by user email
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart retrieved
 */
router.get("/:email", authMiddleware(), cartsController.getCartByEmail);

/**
 * @openapi
 * /api/carts/{email}/details:
 *   get:
 *     tags: [Carts]
 *     summary: Get cart details with products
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
router.get("/:email/details", authMiddleware(), cartsController.getCartDetails);

/**
 * @openapi
 * /api/carts/{email}/count:
 *   get:
 *     tags: [Carts]
 *     summary: Get total item count in cart
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart count retrieved
 */
router.get("/:email/count", authMiddleware(), cartsController.getCartCount);

/**
 * @openapi
 * /api/carts/{email}/items:
 *   post:
 *     tags: [Carts]
 *     summary: Add item to cart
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
 *             required: [ProductId, Amount]
 *             properties:
 *               ProductId: { type: string }
 *               Amount: { type: integer }
 *     responses:
 *       200:
 *         description: Item added to cart
 *   put:
 *     tags: [Carts]
 *     summary: Update item quantity in cart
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
 *             required: [ProductId, Amount]
 *             properties:
 *               ProductId: { type: string }
 *               Amount: { type: integer }
 *     responses:
 *       200:
 *         description: Item updated in cart
 */
router.post("/:email/items", authMiddleware(), cartsController.addItem);
router.put("/:email/items", authMiddleware(), cartsController.updateItem);

// DELETE /:email/clear (swagger oculto intencionalmente)
router.delete("/:email/clear", authMiddleware(), cartsController.clearCart);

/**
 * @openapi
 * /api/carts/{email}/items/[productId]:
 *   delete:
 *     tags: [Carts]
 *     summary: Remove item from cart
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
 *         description: Item removed from cart
 */
router.delete("/:email/items/:productId", authMiddleware(), cartsController.removeItem);

/**
 * @openapi
 * /api/carts/{email}/disable:
 *   patch:
 *     tags: [Carts]
 *     summary: Disable cart (Admin)
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart disabled
 */
router.patch("/:email/disable", authMiddleware("Admin"), cartsController.disableCart);

/**
 * @openapi
 * /api/carts/{email}/enable:
 *   patch:
 *     tags: [Carts]
 *     summary: Enable cart (Admin)
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Cart enabled
 */
router.patch("/:email/enable", authMiddleware("Admin"), cartsController.enableCart);

export default router;
