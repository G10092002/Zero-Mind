import React from "react";

import "./LearningPage.css";

function LearningPage() {

  return (

    <div className="learning-page">

      <h1>
        Start Your Learning Journey
      </h1>

      <p>
        Learn modern technologies with guided instruction videos.
      </p>

      <div className="video-grid">

        <iframe
          src="https://www.youtube.com/embed/Ke90Tje7VS0"
          title="React"
        />

        <iframe
          src="https://www.youtube.com/embed/kqtD5dpn9C8"
          title="Python"
        />

        <iframe
          src="https://www.youtube.com/embed/GxmfcnU3feo"
          title="AI"
        />

      </div>

    </div>

  );
}

export default LearningPage;