import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

function getInitialForm(course) {
  return {
    title: course?.title || "",
    description: course?.description || "",
    category: course?.category || "Design",
    price: String(course?.price ?? 0),
  };
}

export default function CourseForm({ course, busy, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => getInitialForm(course));
  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, price: Number(form.price) });
  };

  return (
    <form className="course-form" onSubmit={submit}>
      <h3>{course ? "Edit course details." : "A new course starts here."}</h3>
      <label>
        Course title
        <input required minLength={3} maxLength={120} value={form.title} onChange={updateField("title")} placeholder="What will students learn?" />
      </label>
      <label>
        Description
        <textarea required minLength={20} maxLength={2000} rows="4" value={form.description} onChange={updateField("description")} placeholder="Tell people what makes this course special..." />
      </label>
      <div className="form-row">
        <label>
          Category
          <input required maxLength={40} value={form.category} onChange={updateField("category")} />
        </label>
        <label>
          Price (USD)
          <input type="number" min="0" max="10000" step="0.01" value={form.price} onChange={updateField("price")} />
        </label>
      </div>
      <div className="course-form-actions">
        <button className="button button-dark" disabled={busy}>
          {busy ? "Saving..." : course ? "Save changes" : "Publish course"} <ArrowUpRight size={16} />
        </button>
        <button type="button" className="course-cancel" onClick={onCancel} disabled={busy}>Cancel</button>
      </div>
    </form>
  );
}
