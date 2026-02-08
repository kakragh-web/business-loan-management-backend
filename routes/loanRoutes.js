import express from "express";
import { getLoans, createLoan } from "../controllers/loanControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", protect, allowRoles("admin", "staff"), getLoans);
router.post("/", protect, allowRoles("admin"), createLoan);

export default router;
