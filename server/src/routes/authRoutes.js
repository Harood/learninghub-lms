import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, register } from "../controllers/authController.js";

const router = Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many attempts. Please wait a little and try again." },
});

router.post(["/register", "/auth/register"], authLimiter, register);
router.post(["/login", "/auth/login"], authLimiter, login);

export default router;
