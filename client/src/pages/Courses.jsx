import { ArrowUpRight, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CourseCard from "../components/CourseCard.jsx";
import CourseForm from "../components/CourseForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api, { getErrorMessage } from "../services/api.js";

export default function Courses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [category, setCategory] = useState("All courses");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const canCreateCourses = user && ["instructor", "admin"].includes(user.role);

  useEffect(() => {
    api.get("/courses")
      .then(({ data }) => setCourses(data.courses))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const createCourse = async (course) => {
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/courses", course);
      setCourses((current) => [data.course, ...current]);
      setCategory("All courses");
      setQuery("");
      setFormOpen(false);
      setNotice("Course published and added to the catalog.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  const categories = useMemo(() => ["All courses", ...new Set(courses.map((course) => course.category))], [courses]);
  const filtered = courses.filter((course) => {
    const matchesCategory = category === "All courses" || course.category === category;
    const matchesQuery = `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="catalog-page">
      <div className="container">
        <div className="catalog-intro-row">
          <div className="catalog-intro"><div className="eyebrow"><span className="eyebrow-dot" /> THE LEARNING LIBRARY</div><h1>Find your next<br /><em>thing.</em></h1><p>Good courses for the skills you’ve been meaning to pick up.</p></div>
          {canCreateCourses && <button className="button button-dark catalog-create" onClick={() => setFormOpen(true)}><Plus size={17} /> Create a course</button>}
        </div>
        {notice && <div className="notice success-notice catalog-notice">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
        {error && <div className="notice error-notice catalog-notice">{error}</div>}
        {formOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setFormOpen(false); }}>
          <section className="course-modal" role="dialog" aria-modal="true" aria-labelledby="create-course-title">
            <div className="course-modal-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> SHARE WHAT YOU KNOW</div><h2 id="create-course-title">Create a course.</h2></div><button className="modal-close" onClick={() => setFormOpen(false)} disabled={busy} aria-label="Close course form"><X size={19} /></button></div>
            <CourseForm key="new-course" busy={busy} onSubmit={createCourse} onCancel={() => setFormOpen(false)} />
          </section>
        </div>}
        <div className="catalog-tools">
          <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search something new..." aria-label="Search courses" /></label>
          <div className="filter-label"><SlidersHorizontal size={16} /> FILTER</div>
          <div className="filter-list">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        </div>
        {loading ? <div className="loading-state">Finding the good stuff...</div> : filtered.length ? <><p className="results-count">{filtered.length} {filtered.length === 1 ? "course" : "courses"} to explore</p><div className="course-grid catalog-grid">{filtered.map((course, index) => <CourseCard key={course._id} course={course} index={index} />)}</div></> : <div className="empty-state"><span>✳</span><h2>Nothing here just yet.</h2><p>Try a different search or check back soon for new courses.</p></div>}
      </div>
    </section>
  );
}
