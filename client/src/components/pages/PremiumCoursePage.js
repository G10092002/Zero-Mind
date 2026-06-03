import React from "react";
import "./PremiumCoursePage.css";

function PremiumCoursePage() {
  return (
    <div className="premium-page">

      <div className="premium-hero">

        <div className="premium-left">

          <span className="premium-tag">
            BEST SELLER
          </span>

          <h1>
            Machine Learning Masterclass
          </h1>

          <p>
            Learn Machine Learning,
            Deep Learning, AI,
            Neural Networks and
            real-world projects from
            scratch.
          </p>

          <div className="rating-section">
            ⭐ 4.9 (28,000 Reviews)
            • 120,000 Students
          </div>

          <div className="creator">
            Created by Zero Mind Academy
          </div>

        </div>

        <div className="premium-right">

          <img
            src="https://images.unsplash.com/photo-1527474305487-b87b222841cc"
            alt="Machine Learning"
          />

          <div className="price-card">

            <h2>₹999</h2>

            <button className="buy-btn">
              Buy Now
            </button>

            <button className="cart-btn">
              Add To Cart
            </button>

            <p>
              30-Day Money Back Guarantee
            </p>

          </div>

        </div>

      </div>

      <div className="course-content">

        <h2>
          What You'll Learn
        </h2>

        <div className="learn-grid">

          <div>
            ✔ Machine Learning Basics
          </div>

          <div>
            ✔ Deep Learning Concepts
          </div>

          <div>
            ✔ Neural Networks
          </div>

          <div>
            ✔ Real-world AI Projects
          </div>

          <div>
            ✔ Python for AI
          </div>

          <div>
            ✔ Industry Ready Skills
          </div>

        </div>

      </div>

      <div className="course-curriculum">

        <h2>Course Curriculum</h2>

        <div className="curriculum-item">
          Module 1 - Introduction to AI
        </div>

        <div className="curriculum-item">
          Module 2 - Python Fundamentals
        </div>

        <div className="curriculum-item">
          Module 3 - Machine Learning
        </div>

        <div className="curriculum-item">
          Module 4 - Deep Learning
        </div>

        <div className="curriculum-item">
          Module 5 - Final Project
        </div>

      </div>

    </div>
  );
}

export default PremiumCoursePage;