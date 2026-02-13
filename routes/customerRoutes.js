import express from "express";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", protect, allowRoles("admin", "staff"), getCustomers);
router.post("/", protect, allowRoles("admin"), createCustomer);
router.put("/:id", protect, allowRoles("admin"), updateCustomer);
router.delete("/:id", protect, allowRoles("admin"), deleteCustomer);

export default router;
