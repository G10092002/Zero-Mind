import React from "react";
import { useParams } from "react-router-dom";
import dataScienceData from "./dataScienceData";

function DataSciencePlayer() {

  const { id } = useParams();

  const course =
    dataScienceData.find(
      (item) => item.id === Number(id)
    );

  if (!course) {
    return <h1>Course Not Found</h1>;
  }

  return (
    <div
      style={{
        background: "#07132c",
        minHeight: "100vh",
        color: "white",
        padding: "40px"
      }}
    >
      <h1>{course.title}</h1>

      {course.videos.map((video, index) => (
        <div
          key={index}
          style={{
            marginTop: "30px"
          }}
        >
          <h3>{video.title}</h3>

          <iframe
            width="900"
            height="500"
            src={video.url}
            title={video.title}
            allowFullScreen
          ></iframe>
        </div>
      ))}
    </div>
  );
}

export default DataSciencePlayer;
