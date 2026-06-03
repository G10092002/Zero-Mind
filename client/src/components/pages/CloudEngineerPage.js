import React from "react";

function CloudEngineerPage() {

  const videos = [
    {
      title: "AWS Cloud Fundamentals",
      url: "https://www.youtube.com/embed/3hLmDS179YE"
    },
    {
      title: "AWS Solutions Architect",
      url: "https://www.youtube.com/embed/Ia-UEYYR44s"
    },
    {
      title: "Cloud Computing Full Course",
      url: "https://www.youtube.com/embed/2LaAJq1lB1Q"
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px"
      }}
    >
      <h1>Cloud Engineer Career Path</h1>
      <p>
        Learn AWS, Azure, DevOps,
        Docker, Kubernetes and Cloud
        Architecture.
      </p>

      {videos.map((video, index) => (
        <div key={index} style={{marginTop:"30px"}}>
          <h3>{video.title}</h3>

          <iframe
            width="100%"
            height="500"
            src={video.url}
            title={video.title}
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}

export default CloudEngineerPage;