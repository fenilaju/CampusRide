import express from "express";

import {
  createUser,
  getUserStats,
  getUsers,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", createUser);

router.get("/", getUsers);

router.get("/stats", getUserStats);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;