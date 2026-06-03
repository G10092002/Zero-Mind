import React from "react";

function DataScientistPage() {

  const videos = [
    {
      title: "Python for Data Science",
      url: "https://www.youtube.com/embed/r-uOLxNrNk8"
    },
    {
      title: "Machine Learning",
      url: "https://www.youtube.com/embed/GwIo3gDZCVQ"
    },
    {
      title: "Data Science Full Course",
      url: "https://www.youtube.com/embed/ua-CiDNNj30"
    }
  ];

  return (
    <div
      style={{
        minHeight:"100vh",
        background:"#0f172a",
        color:"white",
        padding:"40px"
      }}
    >
      <h1>Data Scientist Career Path</h1>

      {videos.map((video,index)=>(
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

export default DataScientistPage;