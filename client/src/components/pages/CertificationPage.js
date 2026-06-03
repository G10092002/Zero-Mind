import React from "react";
import { useNavigate } from "react-router-dom";

function CertificationPage() {
    const navigate =
  useNavigate();

  const courses = [
    "AWS Cloud Practitioner",
    "AWS Solutions Architect",
    "Microsoft Azure Fundamentals",
    "Google Cloud Associate",
    "CompTIA A+",
    "CompTIA Network+",
    "CompTIA Security+",
    "Cisco CCNA",
    "Red Hat Linux",
    "Oracle Database Certification"
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "50px"
      }}
    >
      <h1>IT Certification Courses</h1>

      <p>
        Complete courses and receive
        free completion certificates.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
          marginTop: "30px"
        }}
      >
        {courses.map((course, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h3>{course}</h3>

            <button
  onClick={() =>
    navigate(
      `/certification/${index + 1}`
    )
  }
>
  Start Course
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CertificationPage;