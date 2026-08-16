import express from "express";

import {
  createBus,
  getBuses,
  getBusStats,
  updateBus,
  deleteBus,
  startTrip,
  endTrip,
  updateBusLocation,
} from "../controllers/busController.js";

const router = express.Router();

router.post("/", createBus);

router.get("/", getBuses);

router.get("/stats", getBusStats);

router.put("/:id/start", startTrip);

router.put("/:id/end", endTrip);

router.put("/:id/location", updateBusLocation);

router.put("/:id", updateBus);

router.delete("/:id", deleteBus);

export default router;