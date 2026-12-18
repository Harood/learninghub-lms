import jwt from "jsonwebtoken";
import User from "../models/User.js";

function issueToken(user) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured.");
  return jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

export async function register(req, res, next) {
  try {
    const { name, email, password, role = "student" } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email, and password are required." });
    if (!["student", "instructor"].includes(role)) return res.status(400).json({ message: "Choose student or instructor when registering." });
    const user = await User.create({ name, email, password, role });
    return res.status(201).json({ user: publicUser(user), token: issueToken(user) });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    return res.json({ user: publicUser(user), token: issueToken(user) });
  } catch (error) {
    return next(error);
  }
}
