import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import courseData from "../data/courseData";

function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  const courses = courseData[category] || [];

  return (
    <div
      style={{
        background: "#081226",
        minHeight: "100vh",
        padding: "40px",
        color: "white"
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>
        {category.toUpperCase()} Courses
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px"
        }}
      >
        {courses.map((course) => (
          <div
            key={course.id}
            style={{
              background: "#15233d",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h2>{course.title}</h2>

            <p>
              {course.premium
                ? `Premium - ₹${course.price}`
                : "Free Course"}
            </p>

            <button
              onClick={() =>
                navigate(`/course/${course.id}`)
              }
            >
              View Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;