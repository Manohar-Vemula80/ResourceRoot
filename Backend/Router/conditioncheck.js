import express from "express";
import  { protect } from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";
import {
  preUseCheck,
  postUseCheck
} from "../Controller/conditioncheck.js";

const router = express.Router();

// Faculty → Pre-use check
router.post(
  "/pre-use",
  protect,
  roleMiddleware("Faculty"),
  preUseCheck
);

// Faculty → Post-use check
router.post(
  "/post-use",
  protect,
  roleMiddleware("Faculty"),
  postUseCheck
);

export default router;
