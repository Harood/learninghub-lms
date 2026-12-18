import { ArrowDownRight, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard.jsx";
import api, { getErrorMessage } from "../services/api.js";

const topics = ["Design", "Technology", "Business", "Marketing", "Photography", "Lifestyle"];

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/courses")
      .then(({ data }) => setCourses(data.courses.slice(0, 3)))
      .catch((requestError) => setError(getErrorMessage(requestError)));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Learn a little.<br /><em>Change a lot.</em></h1>
            <p className="hero-description">Practical courses for curious people. Pick up a skill, find your people, and make something you’re proud of.</p>
            <div className="hero-actions"><Link className="button button-dark" to="/courses">Explore courses <ArrowUpRight size={17} /></Link><Link className="text-link" to="/register">I want to teach <ArrowRight size={16} /></Link></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><p><strong>12,000+</strong> curious minds learning</p></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <div className="photo-shape shape-one" /><div className="photo-shape shape-two" />
              <div className="hero-photo-label"><span>FIELD NOTES&nbsp; / &nbsp;VOL. 01</span><strong>Make space<br />to grow.</strong><span>LEARN SOMETHING NEW TODAY ↗</span></div>
              <div className="hero-sticker"><Play size={14} fill="currentColor" /><span>Curiosity<br />looks good<br />on you.</span></div>
            </div>
            <div className="hero-side-note"><ArrowDownRight size={18} /><span>Good things<br />take practice.</span></div>
            <div className="hero-index">01 — 04</div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Course categories"><div className="ticker-track">{[...topics, ...topics].map((topic, index) => <span key={`${topic}-${index}`}>{topic}<i>✳</i></span>)}</div></section>

      <section className="section container">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> THE GOOD STUFF</div><h2>Small steps.<br /><em>Big ideas.</em></h2></div><Link className="text-link" to="/courses">All courses <ArrowRight size={16} /></Link></div>
        {error ? <div className="notice error-notice">{error}</div> : courses.length ? <div className="course-grid">{courses.map((course, index) => <CourseCard key={course._id} course={course} index={index} />)}</div> : <div className="empty-feature"><span>✳</span><h3>Your next favorite class is on its way.</h3><p>We’re getting the first courses ready. Come back soon, or sign up to be part of the community.</p><Link className="text-link" to="/register">Join LearnHub <ArrowRight size={16} /></Link></div>}
      </section>

      <section className="manifesto"><div className="container manifesto-inner"><div className="eyebrow"><span className="eyebrow-dot" /> A DIFFERENT KIND OF CLASSROOM</div><h2>Not more noise.<br />Just <em>more you.</em></h2><p>No gatekeeping. No pressure to have it all figured out. Just thoughtful lessons from people who’ve been where you’re going.</p><Link className="button button-light" to="/courses">Find your starting point <ArrowUpRight size={16} /></Link><div className="manifesto-scribble">✳</div></div></section>

      <section className="container bottom-cta"><div><div className="eyebrow"><span className="eyebrow-dot" /> MAKE A LITTLE ROOM</div><h2>There’s more in you.<br /><em>Let’s find it.</em></h2></div><Link className="button button-dark" to="/register">Start learning <ArrowUpRight size={17} /></Link></section>
    </>
  );
}
