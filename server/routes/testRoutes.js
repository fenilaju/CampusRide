import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/student", protect, authorizeRoles("student"), (req, res) => {
  res.json({
    success: true,
    message: "Student protected route accessed successfully",
    user: req.user,
  });
});
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Admin protected route accessed successfully",
    user: req.user,
  });
});
export default router;