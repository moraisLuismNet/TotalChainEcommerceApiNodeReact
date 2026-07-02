import express from "express";
const router = express.Router();
import shipmentsController from "../controllers/shipmentsController";
import authMiddleware from "../middleware/authMiddleware";

/**
 * @openapi
 * /api/shipments:
 *   get:
 *     tags: [Shipments]
 *     summary: Get all shipments (Admin)
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Shipments retrieved
 */
router.get("/", authMiddleware("Admin"), shipmentsController.getAll);

/**
 * @openapi
 * /api/shipments/order/{orderId}:
 *   get:
 *     tags: [Shipments]
 *     summary: Get shipments by order ID
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Shipments retrieved
 */
router.get("/order/:orderId", authMiddleware(), shipmentsController.getByOrderId);

/**
 * @openapi
 * /api/shipments/tracking/{trackingNumber}:
 *   get:
 *     tags: [Shipments]
 *     summary: Get shipment by tracking number
 *     security: [{ BearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: trackingNumber
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Shipment found
 */
router.get("/tracking/:trackingNumber", authMiddleware(), shipmentsController.getByTrackingNumber);

/**
 * @openapi
 * /api/shipments/my:
 *   get:
 *     tags: [Shipments]
 *     summary: Get my shipments
 *     security: [{ BearerAuth: [] }]
 *     responses:
 *       200:
 *         description: My shipments retrieved
 */
router.get("/my", authMiddleware(), shipmentsController.getMyShipments);

export default router;
