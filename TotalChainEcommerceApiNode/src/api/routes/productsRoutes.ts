import express from "express";
const router = express.Router();
import productsController from "../controllers/productsController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/products:
 *   get:
 *     tags: [Products]
 *     summary: Get all products
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *   post:
 *     tags: [Products]
 *     summary: Create a product
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [Id, Name, Code, ReferenceId]
 *             properties:
 *               Id: { type: string }
 *               Name: { type: string }
 *               Description: { type: string }
 *               Code: { type: string }
 *               Price: { type: number }
 *               ReferenceId: { type: string }
 *               InitialStock: { type: integer }
 *     responses:
 *       201:
 *         description: Product created
 */
router.get("/", productsController.getAll);
router.post("/", authMiddleware("Admin"), productsController.create);

/**
 * @openapi
 * /api/products/by-reference/{referenceId}:
 *   get:
 *     tags: [Products]
 *     summary: Get products by reference ID
 *     parameters:
 *       - in: path
 *         name: referenceId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Products retrieved
 */
router.get("/by-reference/:referenceId", productsController.getByReferenceId);

// GET /search/name/:text (swagger oculto)
router.get("/search/name/:text", productsController.searchByName);

// GET /search/code/:code (swagger oculto)
router.get("/search/code/:code", productsController.searchByCode);

// GET /sorted (swagger oculto)
router.get("/sorted", productsController.getSorted);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get product by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product retrieved
 *       404:
 *         description: Product not found
 *   put:
 *     tags: [Products]
 *     summary: Update product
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
 *               Name: { type: string }
 *               Description: { type: string }
 *               Code: { type: string }
 *               Price: { type: number }
 *               ReferenceId: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       200:
 *         description: Product updated
 *   delete:
 *     tags: [Products]
 *     summary: Delete product
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product deleted
 */
router.get("/:id", productsController.getById);
router.put("/:id", authMiddleware("Admin"), productsController.update);
router.delete("/:id", authMiddleware("Admin"), productsController.remove);

/**
 * @openapi
 * /api/products/{id}/stock:
 *   patch:
 *     tags: [Products]
 *     summary: Update product stock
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
 *               quantity: { type: integer }
 *     responses:
 *       200:
 *         description: Stock updated
 */
router.patch("/:id/stock", authMiddleware("Admin"), productsController.updateStock);

export default router;
