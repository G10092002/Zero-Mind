import { useParams } from "react-router-dom";
import coursesData from "../../data/coursesData";
import "./CourseDetails.css";

function CourseDetails() {
  const { id } = useParams();

  const course = coursesData.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return <h1>Course Not Found</h1>;
  }

  return (
    <div className="course-details">

      <h1>{course.title}</h1>

      <p>Instructor: {course.instructor}</p>

      <div className="video-grid">

        {course.videos.map((video, index) => (
          <div
            key={index}
            className="video-card"
          >
            <iframe
              src={video.url}
              title={video.title}
              allowFullScreen
            ></iframe>

            <h3>{video.title}</h3>

          </div>
        ))}

      </div>

    </div>
  );
}

export default CourseDetails;