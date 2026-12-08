
import { useNavigate } from "react-router-dom";
import "./App.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <div className="logo">
          <span>AI</span> ResumeX
        </div>

        <button className="login-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <main className="dashboard-content">
        <p className="section-label">YOUR WORKSPACE</p>

        <h1>
          Welcome{user.name ? `, ${user.name}` : ""}! 👋
        </h1>

        <p>Create and improve your resume for your next career opportunity.</p>

        <button
          className="primary-btn"
          onClick={() => navigate("/resume-builder")}
        >
          + Create New Resume
        </button>

        <div className="dashboard-grid">
          <button
            className="feature-card dashboard-card"
            onClick={() => navigate("/resume-builder")}
          >
            <div className="feature-icon">📄</div>
            <h3>My Resumes</h3>
            <p>Open the Resume Builder to create or edit your resume.</p>
          </button>

          <button
            className="feature-card dashboard-card"
            onClick={() => navigate("/resume-builder")}
          >
            <div className="feature-icon">✨</div>
            <h3>AI Resume Assistant</h3>
            <p>Open your resume to prepare and improve your content.</p>
          </button>

          <button
            className="feature-card dashboard-card"
            onClick={() => navigate("/resume-builder")}
          >
            <div className="feature-icon">📊</div>
            <h3>ATS Checker</h3>
            <p>Open your resume before we add ATS analysis.</p>
          </button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
