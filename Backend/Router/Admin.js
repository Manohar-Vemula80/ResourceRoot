import express from "express";
import  { protect } from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";
import { getAdminDashboard ,getAllUsers,restrictUser,activateUser,suspendUser,getPenaltyLogs,markPenaltyPaid,waivePenalty,getAdminStats} from "../Controller/Admin.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  roleMiddleware("Admin"),
  getAdminDashboard
);

router.get(
  "/users",
  protect,
  roleMiddleware("Admin"),
  getAllUsers
);

router.put("/users/:id/restrict", restrictUser);
// 🔒 SUSPEND
router.put("/users/:id/suspend", protect, roleMiddleware("Admin"), suspendUser);

// ✅ ACTIVATE
router.put("/users/:id/activate", protect, roleMiddleware("Admin"), activateUser);

router.get("/penalties", protect, roleMiddleware("Admin"), getPenaltyLogs);

router.put("/penalties/:id/pay", protect, roleMiddleware("Admin"), markPenaltyPaid);

router.put("/penalties/:id/waive", protect, roleMiddleware("Admin"), waivePenalty);

// import { getAdminStats } from "../Controller/Admin.js";

router.get(
  "/admin-stats",
  protect,
  roleMiddleware("Admin"),
  getAdminStats
);

export default router;
