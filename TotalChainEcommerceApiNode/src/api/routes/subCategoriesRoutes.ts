import express from "express";
const router = express.Router();
import subCategoriesController from "../controllers/subCategoriesController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/subcategories:
 *   get:
 *     tags: [SubCategories]
 *     summary: Get all subcategories
 *     responses:
 *       200:
 *         description: Subcategories retrieved successfully
 *   post:
 *     tags: [SubCategories]
 *     summary: Create a subcategory
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [Id, Name, CategoryId]
 *             properties:
 *               Id: { type: string }
 *               Name: { type: string }
 *               Description: { type: string }
 *               CategoryId: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       201:
 *         description: Subcategory created
 */
router.get("/", subCategoriesController.getAll);
router.post("/", authMiddleware("Admin"), subCategoriesController.create);

/**
 * @openapi
 * /api/subcategories/by-category/{categoryId}:
 *   get:
 *     tags: [SubCategories]
 *     summary: Get subcategories by category ID
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Subcategories retrieved
 */
router.get("/by-category/:categoryId", subCategoriesController.getByCategoryId);

// GET /search/:text (swagger oculto)
router.get("/search/:text", subCategoriesController.searchByName);

// GET /sorted (swagger oculto)
router.get("/sorted", subCategoriesController.getSorted);

/**
 * @openapi
 * /api/subcategories/{id}:
 *   get:
 *     tags: [SubCategories]
 *     summary: Get subcategory by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Subcategory retrieved
 *       404:
 *         description: Subcategory not found
 *   put:
 *     tags: [SubCategories]
 *     summary: Update subcategory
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
 *               CategoryId: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       200:
 *         description: Subcategory updated
 *   delete:
 *     tags: [SubCategories]
 *     summary: Delete subcategory
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Subcategory deleted
 */
router.get("/:id", subCategoriesController.getById);
router.put("/:id", authMiddleware("Admin"), subCategoriesController.update);
router.delete("/:id", authMiddleware("Admin"), subCategoriesController.remove);

export default router;
