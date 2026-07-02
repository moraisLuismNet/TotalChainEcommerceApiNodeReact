import express from "express";
const router = express.Router();
import categoriesController from "../controllers/categoriesController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/categories:
 *   get:
 *     tags: [Categories]
 *     summary: Get all categories
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *   post:
 *     tags: [Categories]
 *     summary: Create a new category
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [Id, Name]
 *             properties:
 *               Id: { type: string }
 *               Name: { type: string }
 *               Description: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       201:
 *         description: Category created successfully
 */
router.get("/", categoriesController.getAll);
router.post("/", authMiddleware("Admin"), categoriesController.create);

// GET /search/:text (swagger oculto)
router.get("/search/:text", categoriesController.searchByName);

// GET /sorted (swagger oculto)
router.get("/sorted", categoriesController.getSorted);

/**
 * @openapi
 * /api/categories/{id}:
 *   put:
 *     tags: [Categories]
 *     summary: Update category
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
 *               IsActive: { type: boolean }
 *     responses:
 *       200:
 *         description: Category updated
 *   delete:
 *     tags: [Categories]
 *     summary: Delete category
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Category deleted
 */
// GET /:id (swagger oculto)
router.get("/:id", categoriesController.getById);
router.put("/:id", authMiddleware("Admin"), categoriesController.update);
router.delete("/:id", authMiddleware("Admin"), categoriesController.remove);

export default router;
