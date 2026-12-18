import { ArrowUpRight, BookOpen, ChartNoAxesColumnIncreasing, Pencil, Plus, Trash2, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard.jsx";
import CourseForm from "../components/CourseForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api, { getErrorMessage } from "../services/api.js";

export default function Dashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const loadDashboard = useCallback(async () => {
    setError("");
    try {
      if (user.role === "student") {
        const { data } = await api.get("/my-courses");
        setCourses(data.enrollments);
      } else if (user.role === "instructor") {
        const { data } = await api.get("/courses/mine");
        setCourses(data.courses);
      } else {
        const [stats, userList, courseList] = await Promise.all([
          api.get("/admin/analytics"),
          api.get("/admin/users"),
          api.get("/courses"),
        ]);
        setAnalytics(stats.data.analytics);
        setUsers(userList.data.users);
        setCourses(courseList.data.courses);
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }, [user.role]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const openCreateForm = () => {
    setEditingCourse(null);
    setFormOpen(true);
  };

  const openEditForm = (course) => {
    setEditingCourse(course);
    setFormOpen(true);
  };

  const saveCourse = async (courseData) => {
    setBusy(true);
    setError("");
    try {
      if (editingCourse) {
        await api.put(`/courses/${editingCourse._id}`, courseData);
      } else {
        await api.post("/courses", courseData);
      }
      setFormOpen(false);
      setNotice(editingCourse ? "Course changes saved." : "Your new course is live.");
      setEditingCourse(null);
      await loadDashboard();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  const deleteCourse = async (courseId) => {
    if (!window.confirm("Delete this course? This also removes its enrollments.")) return;
    setError("");
    try {
      await api.delete(`/courses/${courseId}`);
      setCourses((items) => items.filter((item) => (item.course?._id || item._id) !== courseId));
      setNotice("Course deleted.");
      if (user.role === "admin") await loadDashboard();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  const changeRole = async (userId, role) => {
    setError("");
    try {
      await api.patch(`/admin/users/${userId}/role`, { role });
      setUsers((items) => items.map((item) => item._id === userId ? { ...item, role } : item));
      setNotice("User role updated.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  const title = user.role === "student" ? "My learning" : user.role === "instructor" ? "Your studio" : "The big picture";
  const closeForm = () => {
    setFormOpen(false);
    setEditingCourse(null);
  };

  return (
    <section className="dashboard-page">
      <div className="container">
        <div className="dashboard-welcome">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR LEARNHUB SPACE · {user.role.toUpperCase()}</div>
            <h1>{title},<br /><em>{user.name.split(" ")[0]}.</em></h1>
            <p>{user.role === "student" ? "Every small step counts. Pick up where you left off." : user.role === "instructor" ? "Your ideas are someone else’s starting point." : "A healthy learning community, at a glance."}</p>
          </div>
          <div className="dashboard-badge">
            {user.role === "student" ? <BookOpen size={24} /> : user.role === "instructor" ? <Plus size={24} /> : <ChartNoAxesColumnIncreasing size={24} />}
            <span>{user.role === "student" ? "KEEP GOING" : user.role === "instructor" ? "MAKE SOMETHING" : "ADMIN DESK"}</span>
          </div>
        </div>

        {error && <div className="notice error-notice">{error}</div>}
        {notice && <div className="notice success-notice">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}

        {user.role === "student" && (
          <div className="dashboard-section">
            <div className="dashboard-section-heading">
              <div><div className="eyebrow"><span className="eyebrow-dot" /> YOUR COURSES</div><h2>Keep that <em>momentum.</em></h2></div>
              <Link className="text-link" to="/courses">Find another course <ArrowUpRight size={16} /></Link>
            </div>
            {courses.length ? (
              <div className="course-grid">
                {courses.map((item, index) => (
                  <div key={item._id} className="enrolled-course">
                    <CourseCard course={item.course} index={index} />
                    <div className="progress-row"><span>Progress</span><strong>{item.progress}%</strong><div className="progress-track"><span style={{ width: `${item.progress}%` }} /></div></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state"><span>✳</span><h2>One little step?</h2><p>You haven’t enrolled in a course yet. Your next favorite thing might be waiting.</p><Link className="button button-dark" to="/courses">Explore courses <ArrowUpRight size={16} /></Link></div>
            )}
          </div>
        )}

        {user.role === "instructor" && (
          <div className="dashboard-section">
            <div className="dashboard-section-heading">
              <div><div className="eyebrow"><span className="eyebrow-dot" /> YOUR COURSES</div><h2>Ideas in <em>progress.</em></h2></div>
              <button className="button button-dark" onClick={openCreateForm}><Plus size={17} /> Add a course</button>
            </div>
            {formOpen && <CourseForm key={editingCourse?._id || "new-course"} course={editingCourse} busy={busy} onSubmit={saveCourse} onCancel={closeForm} />}
            {courses.length ? (
              <div className="course-grid">
                {courses.map((course, index) => <ManagedCourse key={course._id} course={course} index={index} onEdit={openEditForm} onDelete={deleteCourse} />)}
              </div>
            ) : !formOpen && (
              <div className="empty-state"><span>✳</span><h2>Your studio is a blank canvas.</h2><p>Share what you know. Someone out there is ready to learn it.</p><button className="button button-dark" onClick={openCreateForm}><Plus size={17} /> Create a course</button></div>
            )}
          </div>
        )}

        {user.role === "admin" && (
          <div className="dashboard-section">
            <div className="admin-stats">
              {[
                ["People learning", analytics?.users ?? "—", <Users size={20} />],
                ["Courses", analytics?.courses ?? "—", <BookOpen size={20} />],
                ["Enrollments", analytics?.enrollments ?? "—", <ChartNoAxesColumnIncreasing size={20} />],
              ].map(([label, value, icon]) => <div className="admin-stat" key={label}>{icon}<span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="admin-table-wrap">
              <div className="dashboard-section-heading">
                <div><div className="eyebrow"><span className="eyebrow-dot" /> COMMUNITY</div><h2>People making <em>progress.</em></h2></div>
              </div>
              <div className="admin-table">
                <div className="admin-row admin-row-head"><span>NAME</span><span>EMAIL</span><span>ROLE</span></div>
                {users.map((person) => (
                  <div className="admin-row" key={person._id}>
                    <strong>{person.name}</strong><span>{person.email}</span>
                    <select value={person.role} onChange={(event) => changeRole(person._id, event.target.value)} aria-label={`Role for ${person.name}`}>
                      <option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
            <div className="dashboard-section-heading admin-courses-heading">
              <div><div className="eyebrow"><span className="eyebrow-dot" /> COURSE LIBRARY</div><h2>Everything <em>being made.</em></h2></div>
              <button className="button button-dark" onClick={openCreateForm}><Plus size={17} /> Add a course</button>
            </div>
            {formOpen && <CourseForm key={editingCourse?._id || "new-course"} course={editingCourse} busy={busy} onSubmit={saveCourse} onCancel={closeForm} />}
            {courses.length ? (
              <div className="course-grid">
                {courses.map((course, index) => <ManagedCourse key={course._id} course={course} index={index} onEdit={openEditForm} onDelete={deleteCourse} />)}
              </div>
            ) : !formOpen && <div className="empty-state"><span>✳</span><h2>No courses yet.</h2><p>Start the library with a new course.</p><button className="button button-dark" onClick={openCreateForm}><Plus size={17} /> Create a course</button></div>}
          </div>
        )}
      </div>
    </section>
  );
}

function ManagedCourse({ course, index, onEdit, onDelete }) {
  return (
    <div className="managed-course">
      <CourseCard course={course} index={index} />
      <div className="course-management-actions">
        <button className="edit-course" onClick={() => onEdit(course)}><Pencil size={15} /> Edit</button>
        <button className="delete-course" onClick={() => onDelete(course._id)}><Trash2 size={15} /> Delete</button>
      </div>
    </div>
  );
}
