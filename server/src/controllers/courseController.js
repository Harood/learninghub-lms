import mongoose from "mongoose";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

export async function listCourses(req, res, next) {
  try {
    const courses = await Course.find().populate("instructor", "name").sort({ createdAt: -1 });
    return res.json({ courses });
  } catch (error) {
    return next(error);
  }
}

export async function listInstructorCourses(req, res, next) {
  try {
    const courses = await Course.find({ instructor: req.user._id })
      .populate("instructor", "name")
      .sort({ createdAt: -1 });
    return res.json({ courses });
  } catch (error) {
    return next(error);
  }
}

export async function getCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name");
    if (!course) return res.status(404).json({ message: "We couldn't find that course." });
    return res.json({ course });
  } catch (error) {
    return next(error);
  }
}

export async function createCourse(req, res, next) {
  try {
    const { title, description, category, price } = req.body;
    const course = await Course.create({ title, description, category, price, instructor: req.user._id });
    await course.populate("instructor", "name");
    return res.status(201).json({ course });
  } catch (error) {
    return next(error);
  }
}

export async function updateCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "We couldn't find that course." });
    if (req.user.role !== "admin" && !course.instructor.equals(req.user._id)) {
      return res.status(403).json({ message: "You can only edit courses you created." });
    }
    for (const field of ["title", "description", "category", "price"]) {
      if (req.body[field] !== undefined) course[field] = req.body[field];
    }
    await course.save();
    await course.populate("instructor", "name");
    return res.json({ course });
  } catch (error) {
    return next(error);
  }
}

export async function deleteCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "We couldn't find that course." });
    if (req.user.role !== "admin" && !course.instructor.equals(req.user._id)) {
      return res.status(403).json({ message: "You can only delete courses you created." });
    }
    await Promise.all([
      course.deleteOne(),
      Enrollment.deleteMany({ course: course._id }),
    ]);
    return res.json({ message: "Course deleted." });
  } catch (error) {
    return next(error);
  }
}

export async function enrollmentStats(req, res, next) {
  try {
    const [users, courses, enrollments] = await Promise.all([
      mongoose.model("User").countDocuments(),
      Course.countDocuments(),
      Enrollment.countDocuments(),
    ]);
    return res.json({ analytics: { users, courses, enrollments } });
  } catch (error) {
    return next(error);
  }
}
