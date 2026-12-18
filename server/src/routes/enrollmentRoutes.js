import { Router } from "express";
import { enroll, myCourses } from "../controllers/enrollmentController.js";
import { allowRoles, protect } from "../middleware/auth.js";

const router = Router();
router.post("/enroll", protect, allowRoles("student"), enroll);
router.get("/my-courses", protect, allowRoles("student"), myCourses);

export default router;
