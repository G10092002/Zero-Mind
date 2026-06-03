import React from "react";
import { useParams } from "react-router-dom";
import coursesData from "./coursesData";
import "./CoursePlayer.css";

function CoursePlayer() {
  const { id } = useParams();

  console.log("Course ID:", id);
  console.log("Courses Data:", coursesData);

  const course = coursesData?.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div
        style={{
          color: "white",
          padding: "50px",
          background: "#0f172a",
          minHeight: "100vh"
        }}
      >
        <h1>Course Not Found</h1>
      </div>
    );
  }

  return (
    <div className="course-player">
      <div className="course-header">
        <h1>{course.title}</h1>

        <p>
          Instructor: {course.instructor}
        </p>

        <h3>{course.price}</h3>
      </div>

      <div className="video-section">
        {course.videos?.map((video, index) => (
          <div
            className="video-card"
            key={index}
          >
            <iframe
              width="100%"
              height="250"
              src={video.url}
              title={video.title}
              allowFullScreen
            />

            <h3>{video.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursePlayer;