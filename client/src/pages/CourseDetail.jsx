import { ArrowLeft, ArrowUpRight, Check, Clock3, GraduationCap, LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api, { getErrorMessage } from "../services/api.js";

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/courses/${id}`)
      .then(({ data }) => setCourse(data.course))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [id]);

  const enroll = async () => {
    if (!user) return navigate("/login", { state: { from: `/courses/${id}` } });
    setBusy(true);
    setError("");
    try {
      await api.post("/enroll", { courseId: id });
      setNotice("You’re in! Find your course in your dashboard.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="loading-state detail-loading">Loading your course...</div>;
  if (!course) return <section className="container missing-course"><div className="notice error-notice">{error || "We couldn't find that course."}</div><Link to="/courses" className="text-link"><ArrowLeft size={16} /> Back to courses</Link></section>;

  return (
    <section className="detail-page">
      <div className="container">
        <Link to="/courses" className="back-link"><ArrowLeft size={16} /> All courses</Link>
        <div className="detail-layout">
          <div className="detail-main">
            <div className={`detail-art course-art ${["peach", "lavender", "mint", "blue"][course.title.length % 4]}`}><span className="art-category">{course.category}</span><span className="detail-art-copy">A good place<br />to begin.</span><span className="art-mark">✳</span></div>
            <div className="detail-content"><div className="eyebrow"><span className="eyebrow-dot" /> THE COURSE</div><h1>{course.title}</h1><p className="detail-description">{course.description}</p><div className="instructor-card"><div className="instructor-avatar">{(course.instructor?.name || "L").charAt(0).toUpperCase()}</div><div><span>YOUR INSTRUCTOR</span><strong>{course.instructor?.name || "LearnHub instructor"}</strong></div><GraduationCap size={21} /></div><div className="what-you-get"><h2>In this course</h2><div><Check size={17} /> Practical lessons you can put to work right away</div><div><Check size={17} /> Learn at your own pace, on your own time</div><div><Check size={17} /> A supportive community to keep you going</div></div></div>
          </div>
          <aside className="enroll-card"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT STEP</div><div className="enroll-price">{Number(course.price) === 0 ? "Free" : `$${Number(course.price).toFixed(2)}`}<span>USD · one-time</span></div><div className="enroll-info"><span><Clock3 size={16} /> Learn at your own pace</span><span><LockKeyhole size={16} /> Lifetime access</span></div><button className="button button-dark enroll-button" onClick={enroll} disabled={busy || (user && user.role !== "student")}>{busy ? "Joining..." : "Enroll in this course"} <ArrowUpRight size={17} /></button>{user && user.role !== "student" && <p className="form-hint">Only student accounts can enroll.</p>}{notice && <div className="notice success-notice">{notice} <Link to="/dashboard">Go to dashboard <ArrowUpRight size={14} /></Link></div>}{error && <div className="notice error-notice">{error}</div>}<p className="enroll-small">A little learning goes a long way.</p></aside>
        </div>
      </div>
    </section>
  );
}
