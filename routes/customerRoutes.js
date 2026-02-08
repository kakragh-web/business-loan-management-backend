import express from "express";
import {
  getCustomers,
  createCustomer,
} from "../controllers/customerControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", protect, allowRoles("admin", "staff"), getCustomers);
router.post("/", protect, allowRoles("admin"), createCustomer);

export default router;
