import { ArrowUpRight, Clock3, Star } from "lucide-react";
import { Link } from "react-router-dom";

const palettes = ["peach", "lavender", "mint", "blue"];

export default function CourseCard({ course, index = 0 }) {
  const palette = palettes[index % palettes.length];
  const instructor = course.instructor?.name || "LearnHub instructor";

  return (
    <article className="course-card">
      <Link to={`/courses/${course._id}`} className={`course-art ${palette}`}>
        <span className="art-category">{course.category}</span>
        <span className="art-mark">{String(index + 1).padStart(2, "0")}</span>
        <span className="art-link"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="course-card-body">
        <div className="course-meta"><span><Clock3 size={14} /> Self-paced</span><span><Star size={14} fill="currentColor" /> 4.9</span></div>
        <h3><Link to={`/courses/${course._id}`}>{course.title}</Link></h3>
        <p className="course-instructor">with {instructor}</p>
        <div className="course-card-bottom"><span className="course-category">{course.category}</span><strong>{Number(course.price) === 0 ? "Free" : `$${Number(course.price).toFixed(0)}`}</strong></div>
      </div>
    </article>
  );
}
