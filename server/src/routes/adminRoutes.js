import { Router } from "express";
import { listUsers, updateUserRole } from "../controllers/adminController.js";
import { enrollmentStats } from "../controllers/courseController.js";
import { allowRoles, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect, allowRoles("admin"));
router.get("/analytics", enrollmentStats);
router.get("/users", listUsers);
router.patch("/users/:id/role", updateUserRole);

export default router;
