import express from "express";
const router = express.Router();
import imageController from "../controllers/imageController";

router.get("/proxy", imageController.proxy);

export default router;
