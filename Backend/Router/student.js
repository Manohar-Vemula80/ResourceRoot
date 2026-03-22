import express from "express";
import  { protect } from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";
import { getStudentHome } from "../Controller/student.js";

const router = express.Router();

router.get(
  "/home",
  protect,
  roleMiddleware("Student"),
  getStudentHome
);

export default router;
