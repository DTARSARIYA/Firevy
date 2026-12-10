
import express from "express";
import {
  adminLogin,
  getAdminProfile,
} from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/me", protect, getAdminProfile);

export default router;
