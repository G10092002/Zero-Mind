import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaRobot,
  FaCertificate,
  FaBrain,
  FaRocket,
} from "react-icons/fa";

import "./Home.css";

function AiBanner() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate("/ai-premium");
  };

  return (
    <div className="ai-banner-section">

      {/* LEFT CONTENT */}
      <div className="ai-left">

        <h1>
          Reimagine Your Career
          <br />
          In The AI Era
        </h1>

        <p>
          Master future-ready skills with
          Zero-Mind and unlock access to
          real-world learning experiences,
          AI-powered training, certification
          programs, and next-generation
          career opportunities.
        </p>

        <div className="ai-features">

          <div className="feature-box">
            <FaRobot className="feature-icon" />
            <span>Learn AI and More</span>
          </div>

          <div className="feature-box">
            <FaCertificate className="feature-icon" />
            <span>Prep For Certification</span>
          </div>

          <div className="feature-box">
            <FaBrain className="feature-icon" />
            <span>Practice With AI Coaching</span>
          </div>

          <div className="feature-box">
            <FaRocket className="feature-icon" />
            <span>Advance Your Career</span>
          </div>

        </div>

        <button
          className="learn-more-btn"
          onClick={handleLearnMore}
        >
          Learn More
        </button>

        <h3>Starting at ₹500/month</h3>

      </div>

      {/* RIGHT IMAGES */}
      <div className="ai-right">

        <div className="image-box large-box">
          <img
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
            alt="AI"
          />
        </div>

        <div className="right-column">

          <div className="image-box top-box">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop"
              alt="Learning"
            />
          </div>

          <div className="image-box bottom-box">
            <img
              src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop"
              alt="VR"
            />
          </div>

        </div>

      </div>

    </div>
  );
}

export default AiBanner;