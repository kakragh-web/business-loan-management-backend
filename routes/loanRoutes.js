import express from "express";
import { getLoans, createLoan, updateLoan, deleteLoan } from "../controllers/loanControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", protect, allowRoles("admin", "staff"), getLoans);
router.post("/", protect, allowRoles("admin"), createLoan);
router.put("/:id", protect, allowRoles("admin"), updateLoan);
router.delete("/:id", protect, allowRoles("admin"), deleteLoan);

export default router;
