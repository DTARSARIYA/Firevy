
import express from "express";

import {
  createContactEnquiry,
  getContactEnquiries,
  updateContactEnquiryStatus,
  deleteContactEnquiry,
} from "../controllers/contactController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.post("/", createContactEnquiry);

// Admin-only routes
router.get("/", protect, getContactEnquiries);
router.patch("/:id/status", protect, updateContactEnquiryStatus);
router.delete("/:id", protect, deleteContactEnquiry);

export default router;
