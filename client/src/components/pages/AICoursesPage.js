import React from "react";

function AICoursesPage() {
    
  const videos = [
    {
      title: "ChatGPT Complete Course",
      url: "https://www.youtube.com/embed/VtvjbmoDx-I",
    },
    {
      title: "Prompt Engineering",
      url: "https://www.youtube.com/embed/dOxUroR57xs",
    },
    {
      title: "Machine Learning",
      url: "https://www.youtube.com/embed/ukzFI9rgwfU",
    },
    {
      title: "Deep Learning",
      url: "https://www.youtube.com/embed/aircAruvnKk",
    },
  ];

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
      }}
    >
      <h1>Generative AI Courses</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(400px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {videos.map((video, index) => (
          <div key={index}>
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

export default AICoursesPage;