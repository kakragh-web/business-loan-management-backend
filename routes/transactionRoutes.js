import express from "express";
import {
  getTransactions,
  createTransaction,
} from "../controllers/transactionControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", protect, allowRoles("admin", "staff"), getTransactions);
router.post("/", protect, allowRoles("admin"), createTransaction);

export default router;
