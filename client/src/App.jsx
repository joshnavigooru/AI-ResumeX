import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./Dashboard";
import ResumeBuilder from "./ResumeBuilder";
function Home() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="logo">
          <span>AI</span> ResumeX
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#templates">Templates</a>
          <a href="#ats">ATS Checker</a>
        </div>

        <div className="nav-buttons">

          {/* LOGIN BUTTON */}
          <button
            className="login-btn"
            onClick={() => window.location.href = "/login"}
          >
            Login
          </button>

          {/* SIGN UP BUTTON */}
          <button
            className="signup-btn"
            onClick={() => window.location.href = "/register"}
          >
            Sign Up
          </button>

        </div>

      </nav>


      {/* ================= HERO SECTION ================= */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="badge">
            ✨ AI-Powered Resume Builder
          </div>

          <h1>
            Build a Resume That
            <span> Gets Noticed.</span>
          </h1>

          <p>
            Create professional, ATS-friendly resumes with AI.
            Build your resume, improve your content, check ATS
            compatibility and prepare for your dream job.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Build My Resume →
            </button>

            <button className="secondary-btn">
              Check ATS Score
            </button>

          </div>

          <div className="trust">
            ✓ AI-powered &nbsp;&nbsp;
            ✓ ATS-friendly &nbsp;&nbsp;
            ✓ Professional templates
          </div>

        </div>


        {/* ================= RESUME PREVIEW ================= */}
        <div className="resume-preview">

          <div className="resume-card">

            <div className="resume-top">

              <div>
                <h2>JOSHNAVI GOORU</h2>
                <p>Computer Science Student</p>
              </div>

              <div className="profile-circle">
                J
              </div>

            </div>

            <div className="resume-line"></div>

            <h3>PROFILE</h3>

            <p className="small-text">
              Motivated computer science student with strong
              interest in software development, AI and machine
              learning.
            </p>


            <h3>EDUCATION</h3>

            <p className="small-text">
              B.Tech – Computer Science & Engineering
            </p>


            <h3>SKILLS</h3>

            <div className="skills">
              <span>Java</span>
              <span>Python</span>
              <span>React</span>
              <span>SQL</span>
            </div>


            <h3>PROJECTS</h3>

            <p className="small-text">
              AI Resume Builder • Full Stack Web Application
            </p>

          </div>


          <div className="ai-bubble">
            ✨ AI Enhanced
          </div>

          <div className="ats-bubble">
            ATS Score <strong>92%</strong>
          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}
      <section className="features" id="features">

        <div className="section-heading">

          <p className="section-label">
            POWERFUL FEATURES
          </p>

          <h2>
            Everything you need to build
            <span> a better resume.</span>
          </h2>

          <p>
            From creating your resume to preparing for interviews,
            AI ResumeX helps you throughout your job search.
          </p>

        </div>


        <div className="feature-grid">

          <div className="feature-card">

            <div className="feature-icon">
              ✨
            </div>

            <h3>
              AI Resume Assistant
            </h3>

            <p>
              Improve your summary, experience and project
              descriptions using AI.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>

            <h3>
              ATS Analyzer
            </h3>

            <p>
              Analyze your resume structure, keywords and
              job-description compatibility.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📄
            </div>

            <h3>
              Professional Templates
            </h3>

            <p>
              Choose from modern, minimal and ATS-friendly
              resume templates.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🎯
            </div>

            <h3>
              Job Matching
            </h3>

            <p>
              Compare your resume with a job description and
              identify relevant missing skills.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🤖
            </div>

            <h3>
              AI Career Assistant
            </h3>

            <p>
              Get personalized help with resumes, applications
              and interview preparation.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📱
            </div>

            <h3>
              Public Resume
            </h3>

            <p>
              Create a shareable resume profile that recruiters
              can view online.
            </p>

          </div>

        </div>

      </section>


      {/* ================= TEMPLATES ================= */}
      <section className="templates" id="templates">

        <div className="section-heading">

          <p className="section-label">
            RESUME TEMPLATES
          </p>

          <h2>
            Choose your professional
            <span> style.</span>
          </h2>

        </div>


        <div className="template-grid">


          {/* CLASSIC */}
          <div className="template-card">

            <div className="template-preview classic">

              <div className="fake-title"></div>

              <div className="fake-line"></div>

              <div className="fake-line short"></div>

              <div className="fake-section"></div>

              <div className="fake-line"></div>

              <div className="fake-line"></div>

            </div>

            <h3>
              Classic
            </h3>

            <p>
              Clean and ATS-friendly
            </p>

          </div>


          {/* MODERN */}
          <div className="template-card">

            <div className="template-preview modern">

              <div className="fake-title"></div>

              <div className="fake-line"></div>

              <div className="fake-line short"></div>

              <div className="fake-section"></div>

              <div className="fake-line"></div>

              <div className="fake-line"></div>

            </div>

            <h3>
              Modern
            </h3>

            <p>
              Professional and stylish
            </p>

          </div>


          {/* MINIMAL */}
          <div className="template-card">

            <div className="template-preview minimal">

              <div className="fake-title"></div>

              <div className="fake-line"></div>

              <div className="fake-line short"></div>

              <div className="fake-section"></div>

              <div className="fake-line"></div>

              <div className="fake-line"></div>

            </div>

            <h3>
              Minimal
            </h3>

            <p>
              Simple and elegant
            </p>

          </div>

        </div>

      </section>


      {/* ================= ATS SECTION ================= */}
      <section className="ats-section" id="ats">

        <div>

          <p className="section-label">
            ATS CHECKER
          </p>

          <h2>
            Know how your resume performs
            <span> before you apply.</span>
          </h2>

          <p>
            Analyze important resume factors such as keywords,
            sections, formatting and job-description matching.
          </p>

          <button className="primary-btn">
            Check My Resume →
          </button>

        </div>


        {/* ATS SCORE CARD */}
        <div className="score-card">

          <p>
            Resume ATS Compatibility
          </p>

          <div className="score">
            92<span>%</span>
          </div>

          <div className="score-status">
            ✓ Strong compatibility
          </div>


          <div className="score-item">

            <span>
              Keywords
            </span>

            <strong>
              94%
            </strong>

          </div>


          <div className="score-item">

            <span>
              Formatting
            </span>

            <strong>
              96%
            </strong>

          </div>


          <div className="score-item">

            <span>
              Sections
            </span>

            <strong>
              100%
            </strong>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer>

        <div className="footer-logo">
          <span>AI</span> ResumeX
        </div>

        <p>
          Build smarter. Apply better. Grow your career.
        </p>

        <p className="copyright">
          © 2026 AI ResumeX. All rights reserved.
        </p>

      </footer>

    </div>
  );
}


/* ================= ROUTING ================= */

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN PAGE */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER PAGE */}
        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/resume-builder"
          element={<ResumeBuilder />}
        />

      </Routes>

    </BrowserRouter>

  );
}


export default App;