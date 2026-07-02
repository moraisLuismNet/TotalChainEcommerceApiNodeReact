import express from "express";
const router = express.Router();
import usersController from "../controllers/usersController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/users:
 *   get:
 *     tags: [Users]
 *     summary: Get all users (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Users retrieved
 */
router.get("/", authMiddleware("Admin"), usersController.getAllUsers);

/**
 * @openapi
 * /api/users/{email}:
 *   delete:
 *     tags: [Users]
 *     summary: Delete user (Admin)
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete("/:email", authMiddleware("Admin"), usersController.deleteUser);

/**
 * @openapi
 * /api/users/{email}:
 *   put:
 *     tags: [Users]
 *     summary: Update user (Admin)
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User updated
 */
router.put("/:email", authMiddleware("Admin"), usersController.updateUser);

export default router;
