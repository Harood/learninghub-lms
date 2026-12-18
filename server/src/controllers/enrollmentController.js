import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

export async function enroll(req, res, next) {
  try {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ message: "Choose a course to enroll in." });
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "We couldn't find that course." });
    const enrollment = await Enrollment.create({ student: req.user._id, course: course._id });
    await enrollment.populate({ path: "course", populate: { path: "instructor", select: "name" } });
    return res.status(201).json({ enrollment });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "You’re already enrolled in this course." });
    return next(error);
  }
}

export async function myCourses(req, res, next) {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({ path: "course", populate: { path: "instructor", select: "name" } })
      .sort({ createdAt: -1 });
    return res.json({ enrollments });
  } catch (error) {
    return next(error);
  }
}
