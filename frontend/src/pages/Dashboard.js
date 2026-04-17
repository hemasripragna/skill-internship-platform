import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

function Dashboard() {
  const [skill, setSkill] = useState("");
  const [internships, setInternships] = useState([]);
  const navigate = useNavigate();

  // Check if user is logged in
  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // Search internships
  const searchInternships = async () => {
    if (!skill) {
      alert("Please enter a skill");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/internships?skill=${skill}`
      );
      const data = await response.json();

      console.log("API Response:", data); // debug

      // Safely extract array
      if (Array.isArray(data)) {
        setInternships(data);
      } else if (data.internships && Array.isArray(data.internships)) {
        setInternships(data.internships);
      } else {
        setInternships([]);
        console.warn("No internships found in API response");
      }
    } catch (error) {
      console.error("Error fetching internships:", error);
      alert("Error fetching internships. Check console.");
      setInternships([]);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>

      {/* Search */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Enter Skill (Python, React, Java...)"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button onClick={searchInternships}>Search</button>
      </div>

      {/* Internship Grid */}
      <div className="internship-list">
        {Array.isArray(internships) && internships.length > 0 ? (
          internships.map((item, index) => (
            <div key={index} className="internship-card">
              <h3>{item.title}</h3>
              <p><b>Company:</b> {item.company}</p>
              <p><b>Location:</b> {item.location}</p>
              <p>{item.description}</p>
              <a href={item.applyLink} target="_blank" rel="noreferrer">
                <button className="apply-button">Apply Now</button>
              </a>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px", color: "#fff" }}>
            No internships found
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;