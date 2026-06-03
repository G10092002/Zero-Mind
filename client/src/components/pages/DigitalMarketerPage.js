import React from "react";

function DigitalMarketerPage() {

  const videos = [
    {
      title:"Digital Marketing Full Course",
      url:"https://www.youtube.com/embed/nU-IIXBWlS4"
    },
    {
      title:"SEO Masterclass",
      url:"https://www.youtube.com/embed/DvwS7cV9GmQ"
    },
    {
      title:"Google Ads Training",
      url:"https://www.youtube.com/embed/5r0j4NfYxjM"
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
      <h1>Digital Marketer Career Path</h1>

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

export default DigitalMarketerPage;