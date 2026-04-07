import React, { useState } from "react";

function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", background: "linear-gradient(135deg,#020617,#0f172a,#020617)", color: "#e2e8f0" }}>

      {/* Navbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 50px", background: "rgba(15,23,42,0.7)", backdropFilter: "blur(10px)", position: "sticky", top: 0, boxShadow: "0 2px 15px rgba(0,0,0,0.4)", zIndex: 100 }}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#38bdf8" }}>Shaili</h2>
        <div style={{ display: "flex", gap: "30px", fontWeight: "500" }}>
          <a href="#about" style={navStyle}>About</a>
          <a href="#projects" style={navStyle}>Projects</a>
          <a href="#experience" style={navStyle}>Experience</a>
        </div>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "120px 20px" }}>
        <h1 style={{ fontSize: "75px", fontWeight: "900", marginBottom: "10px", color: "#f8fafc" }}>Shaili Jaiswal</h1>
        <h2 style={{ fontSize: "42px", fontWeight: "700", marginBottom: "20px", color: "#38bdf8" }}>
          Data Scientist
        </h2>
        <p style={{ fontSize: "18px", maxWidth: "600px", margin: "auto", color: "#94a3b8" }}>
          Building intelligent systems using Machine Learning, NLP and Data Analytics
        </p>
        <button
          style={btnStyle}
          onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
        >
          View Projects
        </button>
      </div>

      {/* About */}
      <section id="about" style={sectionStyle}>
        <h2 style={titleStyle}>About Me</h2>
        <p>
          Data Science professional with 2+ years of experience in Python, SQL, Power BI,
          Machine Learning and NLP.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" style={sectionStyle}>
        <h2 style={titleStyle}>Projects</h2>

        <div style={cardContainer}>
          <div
            style={{ ...cardStyle, background: "#1e293b" }}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
            onClick={() => setActiveProject("gold")}
          >
            <h3>Gold & Silver Prediction</h3>
            <p>Machine Learning + NLP</p>
          </div>

          <div
            style={{ ...cardStyle, background: "#1e293b" }}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
            onClick={() => setActiveProject("cnn")}
          >
            <h3>Cat vs Dog Classifier</h3>
            <p>Deep Learning (CNN)</p>
          </div>
        </div>

        {activeProject && (
          <div style={detailCard}>
            {activeProject === "gold" && (
              <>
                <h3>Gold & Silver Prediction</h3>
                <p>Random Forest + Sentiment Analysis using real-time data.</p>
              </>
            )}

            {activeProject === "cnn" && (
              <>
                <h3>Cat vs Dog Classification</h3>
                <p>CNN + Transfer Learning (ResNet, VGG16).</p>
              </>
            )}
          </div>
        )}
      </section>

      {/* Experience */}
      <section id="experience" style={sectionStyle}>
        <h2 style={titleStyle}>Experience</h2>

        <div style={cardContainer}>
          <div style={{ ...cardStyle, background: "#1e293b" }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <h3>Data Analyst</h3>
            <p>Power BI dashboards, SQL, ETL pipelines</p>
          </div>

          <div style={{ ...cardStyle, background: "#1e293b" }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <h3>Data Science Intern</h3>
            <p>ML models, evaluation metrics</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section style={sectionStyle}>
        <h2 style={titleStyle}>Skills</h2>

        <div style={cardContainer}>
          {["Python", "SQL", "Power BI", "Machine Learning", "Deep Learning","NLP","Scikit-Learn","TensorFlow","PyTorch","Keras"].map((skill) => (
            <div key={skill} style={skillCard} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "30px", background: "#020617", marginTop: "40px" }}>
        © 2026 Shaili Jaiswal
      </footer>

    </div>
  );
}

// Hover Effects
const hoverIn = (e) => {
  e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
  e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.6)";
};

const hoverOut = (e) => {
  e.currentTarget.style.transform = "translateY(0) scale(1)";
  e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
};

// Styles
const navStyle = {
  textDecoration: "none",
  color: "#e2e8f0"
};

const btnStyle = {
  marginTop: "25px",
  padding: "14px 30px",
  borderRadius: "30px",
  border: "none",
  background: "#38bdf8",
  color: "black",
  fontWeight: "600",
  cursor: "pointer",
};

const sectionStyle = {
  padding: "80px 20px",
  maxWidth: "1000px",
  margin: "auto"
};

const titleStyle = {
  fontSize: "30px",
  marginBottom: "20px",
  color: "#38bdf8"
};

const cardContainer = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap"
};

const cardStyle = {
  padding: "25px",
  borderRadius: "16px",
  cursor: "pointer",
  flex: "1 1 250px",
  transition: "0.3s",
  border: "1px solid rgba(255,255,255,0.05)"
};

const detailCard = {
  marginTop: "20px",
  padding: "20px",
  background: "#334155",
  borderRadius: "12px"
};

const skillCard = {
  background: "#1e293b",
  padding: "12px 18px",
  borderRadius: "20px",
  textAlign: "center",
  fontWeight: "500",
  cursor: "pointer"
};

export default App;