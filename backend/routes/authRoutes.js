
import express from "express";
import {
  adminLogin,
  changeAdminCredentials,
  getAdminProfile,
} from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.post("/change-credentials", changeAdminCredentials);
router.get("/me", protect, getAdminProfile);

export default router;
