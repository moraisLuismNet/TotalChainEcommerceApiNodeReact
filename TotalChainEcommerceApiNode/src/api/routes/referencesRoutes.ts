import express from "express";
const router = express.Router();
import referencesController from "../controllers/referencesController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/references:
 *   get:
 *     tags: [References]
 *     summary: Get all references
 *     responses:
 *       200:
 *         description: References retrieved successfully
 *   post:
 *     tags: [References]
 *     summary: Create a reference
 *     security: [{ BearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [Id, Name, SubCategoryId]
 *             properties:
 *               Id: { type: string }
 *               Name: { type: string }
 *               Description: { type: string }
 *               SubCategoryId: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       201:
 *         description: Reference created
 */
router.get("/", referencesController.getAll);
router.post("/", authMiddleware("Admin"), referencesController.create);

/**
 * @openapi
 * /api/references/by-subcategory/{subCategoryId}:
 *   get:
 *     tags: [References]
 *     summary: Get references by subcategory ID
 *     parameters:
 *       - in: path
 *         name: subCategoryId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: References retrieved
 */
router.get("/by-subcategory/:subCategoryId", referencesController.getBySubCategoryId);

// GET /search/:text (swagger oculto)
router.get("/search/:text", referencesController.searchByName);

// GET /sorted (swagger oculto)
router.get("/sorted", referencesController.getSorted);

/**
 * @openapi
 * /api/references/{id}:
 *   get:
 *     tags: [References]
 *     summary: Get reference by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Reference retrieved
 *       404:
 *         description: Reference not found
 *   put:
 *     tags: [References]
 *     summary: Update reference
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
 *               SubCategoryId: { type: string }
 *               IsActive: { type: boolean }
 *     responses:
 *       200:
 *         description: Reference updated
 *   delete:
 *     tags: [References]
 *     summary: Delete reference
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Reference deleted
 */
router.get("/:id", referencesController.getById);
router.put("/:id", authMiddleware("Admin"), referencesController.update);
router.delete("/:id", authMiddleware("Admin"), referencesController.remove);

export default router;
