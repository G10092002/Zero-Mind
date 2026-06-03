import React from "react";
import { useNavigate } from "react-router-dom";

function DataSciencePage() {

  const navigate = useNavigate();

  const courses = [
    "Python for Data Science",
    "Data Analytics",
    "Machine Learning",
    "Deep Learning",
    "Power BI",
    "Tableau",
    "Statistics",
    "Data Visualization",
    "Big Data",
    "NLP"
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
      <h1>Data Science Courses</h1>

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
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                cursor: "pointer"
              }}
              onClick={() =>
                navigate(
                  `/data-science-player/${index + 1}`
                )
              }
            >
              Learn Now
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default DataSciencePage;