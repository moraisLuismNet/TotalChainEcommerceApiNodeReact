import express from "express";
const router = express.Router();
import kardexController from "../controllers/kardexController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/kardex:
 *   get:
 *     tags: [Kardex]
 *     summary: Get all kardex entries
 *     responses:
 *       200:
 *         description: Kardex entries retrieved
 */
router.get("/", kardexController.getAll);

/**
 * @openapi
 * /api/kardex/product/{productId}:
 *   get:
 *     tags: [Kardex]
 *     summary: Get kardex entries by product ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Kardex entries retrieved
 */
router.get("/product/:productId", kardexController.getByProductId);

/**
 * @openapi
 * /api/kardex/entry:
 *   post:
 *     tags: [Kardex]
 *     summary: Register inventory entry
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId, quantity]
 *             properties:
 *               productId: { type: string }
 *               quantity: { type: integer }
 *               description: { type: string }
 *     responses:
 *       200:
 *         description: Entry registered
 */
router.post("/entry", authMiddleware("Admin"), kardexController.registerEntry);

/**
 * @openapi
 * /api/kardex/exit:
 *   post:
 *     tags: [Kardex]
 *     summary: Register inventory exit
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId, quantity]
 *             properties:
 *               productId: { type: string }
 *               quantity: { type: integer }
 *               description: { type: string }
 *     responses:
 *       200:
 *         description: Exit registered
 */
router.post("/exit", authMiddleware("Admin"), kardexController.registerExit);

export default router;
