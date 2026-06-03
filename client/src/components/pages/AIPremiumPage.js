import React from "react";
import "./AIPremiumPage.css";

function AIPremiumPage() {
  const courses = [
    {
      title: "Generative AI Mastery",
      price: "₹4,999",
      emi: "₹417/month",
      level: "Beginner to Advanced",
    },
    {
      title: "Prompt Engineering",
      price: "₹2,999",
      emi: "₹250/month",
      level: "Intermediate",
    },
    {
      title: "ChatGPT Complete Course",
      price: "₹3,499",
      emi: "₹292/month",
      level: "All Levels",
    },
    {
      title: "AI Agent Development",
      price: "₹5,999",
      emi: "₹500/month",
      level: "Advanced",
    },
    {
      title: "Machine Learning Bootcamp",
      price: "₹4,499",
      emi: "₹375/month",
      level: "Intermediate",
    },
    {
      title: "Deep Learning with Python",
      price: "₹5,499",
      emi: "₹458/month",
      level: "Advanced",
    }
  ];

  const handleEnroll = (course) => {
    alert(
      `Proceeding to payment for ${course}`
    );
  };

  return (
    <div className="ai-premium-page">

      <div className="hero-section">

        <h1>
          AI Career Accelerator
        </h1>

        <p>
          Learn AI, Generative AI,
          Machine Learning and Prompt
          Engineering from industry experts.
        </p>

      </div>

      <div className="pricing-banner">

        <div>
          <h2>Unlimited AI Learning</h2>
          <h1>₹999/month</h1>
          <p>EMI Available • Certificate Included</p>
        </div>

        <button>
          Subscribe Now
        </button>

      </div>

      <h2 className="course-heading">
        Premium AI Courses
      </h2>

      <div className="courses-grid">

        {courses.map((course, index) => (

          <div
            className="premium-card"
            key={index}
          >

            <div className="premium-tag">
              PREMIUM
            </div>

            <h3>{course.title}</h3>

            <p>{course.level}</p>

            <h2>{course.price}</h2>

            <span>
              EMI: {course.emi}
            </span>

            <button
              onClick={() =>
                handleEnroll(course.title)
              }
            >
              Enroll Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AIPremiumPage;