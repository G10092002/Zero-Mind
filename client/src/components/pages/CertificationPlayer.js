import React from "react";
import { useParams } from "react-router-dom";
import certificationData from "./certificationData";

function CertificationPlayer() {

  const { id } = useParams();

  const course =
    certificationData.find(
      (item) =>
        item.id === Number(id)
    );

  if (!course) {
    return (
      <h1>
        Course Not Found
      </h1>
    );
  }

  return (
    <div
      style={{
        background:"#0f172a",
        minHeight:"100vh",
        padding:"40px",
        color:"white"
      }}
    >
      <h1>{course.title}</h1>

      {course.videos.map(
        (video,index)=>(
          <div
            key={index}
            style={{
              marginTop:"30px"
            }}
          >
            <iframe
              width="900"
              height="500"
              src={video.url}
              title={video.title}
              allowFullScreen
            />

            <h3>
              {video.title}
            </h3>
          </div>
        )
      )}
    </div>
  );
}

export default CertificationPlayer;