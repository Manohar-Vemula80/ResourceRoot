import express from "express";
import {protect}  from "../middleware/authmiddleware.js";
import  roleMiddleware  from "../middleware/rolemiddleware.js";
import {
  getEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment,
  getAllEquipment
} from "../Controller/Equipment.js";




const router = express.Router();

// STUDENT → Browse equipment
router.get("/", protect, getEquipment);

// ADMIN → Add equipment
router.post(
  "/",
  protect,
  roleMiddleware("Admin"),
  addEquipment
);

// ADMIN → Update equipment
router.put(
  "/:id",
  protect,
  roleMiddleware("Admin"),
  updateEquipment
);

// ADMIN → Delete equipment
router.delete(
  "/:id",
  protect,
  roleMiddleware("Admin"),
  deleteEquipment
);

router.get("/all", protect, roleMiddleware("student"), getAllEquipment);

export default router;
