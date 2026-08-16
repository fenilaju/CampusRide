
import express from "express";

import {
  createRoute,
  getRoutes,
  getRouteStats,
  updateRoute,
  deleteRoute,
} from "../controllers/routeController.js";

const router = express.Router();

router.post("/", createRoute);
router.get("/", getRoutes);
router.get("/stats", getRouteStats);
router.put("/:id", updateRoute);
router.delete("/:id", deleteRoute);

export default router;
