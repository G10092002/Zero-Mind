import React from "react";
import "./Home.css";
import CourseSuggestionPopup from "./CourseSuggestionPopup";

function Banner() {
  const goToCourses = () => {
    window.location.href = "/courses";
  };

  const goToLearning = () => {
    window.location.href = "/learning";
  };

  return (
    <div className="banner-container">
      <CourseSuggestionPopup />

      <div className="banner-content">
        <h1>
          Unlock Your Future With
          <span> Zero-Mind</span>
        </h1>

        <p>
          Learn smarter, grow faster, and build real-world skills with
          industry-leading courses designed for tomorrow’s innovators.
        </p>

        <div className="banner-buttons">
          <button
            className="explore-btn"
            onClick={goToCourses}
          >
            Explore Courses
          </button>

          <button
            className="start-btn"
            onClick={goToLearning}
          >
            Start Learning
          </button>
        </div>
      </div>

      <div className="banner-image">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="learning"
        />
      </div>
    </div>
  );
}

export default Banner;