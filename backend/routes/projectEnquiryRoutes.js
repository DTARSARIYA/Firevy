
import express from "express";

import {
  createProjectEnquiry,
  getProjectEnquiries,
  updateProjectEnquiryStatus,
  deleteProjectEnquiry,
} from "../controllers/projectEnquiryController.js";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public route with optional project brief upload
router.post("/", upload.single("briefFile"), createProjectEnquiry);

// Admin-only routes
router.get("/", protect, getProjectEnquiries);
router.patch("/:id/status", protect, updateProjectEnquiryStatus);
router.delete("/:id", protect, deleteProjectEnquiry);

export default router;
