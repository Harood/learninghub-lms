import User from "../models/User.js";

export async function listUsers(req, res, next) {
  try {
    const users = await User.find().select("name email role createdAt").sort({ createdAt: -1 });
    return res.json({ users });
  } catch (error) {
    return next(error);
  }
}

export async function updateUserRole(req, res, next) {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You can't change your own role." });
    }
    const { role } = req.body;
    if (!["admin", "instructor", "student"].includes(role)) {
      return res.status(400).json({ message: "Role must be admin, instructor, or student." });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true, runValidators: true })
      .select("name email role");
    if (!user) return res.status(404).json({ message: "We couldn't find that user." });
    return res.json({ user });
  } catch (error) {
    return next(error);
  }
}
