import { Router } from "express";
import { getModelsController } from "../controllers/model.controller.js";

const router = Router();

router.get("/", getModelsController);

export default router;