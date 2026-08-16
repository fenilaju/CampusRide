import express from "express";

import {
  startTrip,
  endTrip,
  getTrips,
  getTripById,
  getOngoingTrip,
} from "../controllers/tripController.js";

const router = express.Router();

router.post("/start", startTrip);

router.put("/end/:tripId", endTrip);

router.get("/", getTrips);

router.get("/ongoing", getOngoingTrip);

router.get("/:id", getTripById);

export default router;