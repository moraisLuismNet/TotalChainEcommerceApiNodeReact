import express from "express";
const router = express.Router();
import stocksController from "../controllers/stocksController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/stocks:
 *   get:
 *     tags: [Stocks]
 *     summary: Get all stock entries
 *     responses:
 *       200:
 *         description: Stocks retrieved successfully
 *   post:
 *     tags: [Stocks]
 *     summary: Create a stock entry
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [Id, ProductId, Quantity]
 *             properties:
 *               Id: { type: string }
 *               ProductId: { type: string }
 *               Quantity: { type: integer }
 *               Unit: { type: string }
 *     responses:
 *       201:
 *         description: Stock created
 */
router.get("/", stocksController.getAll);
router.post("/", authMiddleware("Admin"), stocksController.create);

/**
 * @openapi
 * /api/stocks/product/{productId}:
 *   get:
 *     tags: [Stocks]
 *     summary: Get stock by product ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Stock entries retrieved
 */
router.get("/product/:productId", stocksController.getByProductId);

/**
 * @openapi
 * /api/stocks/{id}:
 *   put:
 *     tags: [Stocks]
 *     summary: Update stock entry
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Quantity: { type: integer }
 *               Unit: { type: string }
 *     responses:
 *       200:
 *         description: Stock updated
 *   delete:
 *     tags: [Stocks]
 *     summary: Delete stock entry
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Stock deleted
 */
router.put("/:id", authMiddleware("Admin"), stocksController.update);
router.delete("/:id", authMiddleware("Admin"), stocksController.remove);

export default router;
