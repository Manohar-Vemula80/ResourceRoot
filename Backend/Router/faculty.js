import express from "express";
import { getFacultyHome } from "../Controller/faculty.js";
import { protect } from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";

const router = express.Router();

router.get(
  "/home",
  protect,
  roleMiddleware("Faculty"),
  getFacultyHome
);

export default router;
