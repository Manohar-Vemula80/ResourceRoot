import express from "express";
import { protect } from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";
import {
  getApprovalRequests,
  approveRequest,
  rejectRequest,
  getHistory ,// Import the new function
  returnRequest
} from "../Controller/Approval.js";

const router = express.Router();

// 1. Dashboard (Pending only)
router.get("/", protect, roleMiddleware("Faculty"), getApprovalRequests);

// 2. History (Move this BEFORE the :id routes)
router.get("/history", protect, roleMiddleware("Faculty"), getHistory);

// 3. Actions
router.put("/:id/approve", protect, roleMiddleware("Faculty"), approveRequest);
router.put("/:id/reject", protect, roleMiddleware("Faculty"), rejectRequest);
router.put("/:id/return", protect, roleMiddleware("Faculty"), returnRequest);

// Example: Issue equipment API


export default router;