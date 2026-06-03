import React from "react";
import "./PopularSkills.css";

function PopularSkills() {

  return (

    <div className="skills-section">

      <h1 className="skills-title">
        Popular Skills
      </h1>

      <div className="skills-container">

        {/* LEFT SIDE */}

        <div className="skills-left">

          <h2>
            ChatGPT is a top skill
          </h2>

          <a
            href="https://www.youtube.com/results?search_query=chatgpt+course"
            target="_blank"
            rel="noreferrer"
          >
            See ChatGPT courses →
          </a>

          <p>
            5,588,771 learners
          </p>

          <button>
            Show all trending skills ↗
          </button>

        </div>

        {/* DEVELOPMENT */}

        <div className="skills-column">

          <h2>
            Development
          </h2>

          <a
            href="https://www.youtube.com/results?search_query=python+full+course"
            target="_blank"
            rel="noreferrer"
          >
            Python →
          </a>

          <p>
            Learn Python Programming
          </p>

          <a
            href="https://www.youtube.com/results?search_query=web+development+course"
            target="_blank"
            rel="noreferrer"
          >
            Web Development →
          </a>

          <p>
            Frontend + Backend Development
          </p>

          <a
            href="https://www.youtube.com/results?search_query=data+science+course"
            target="_blank"
            rel="noreferrer"
          >
            Data Science →
          </a>

          <p>
            AI & Analytics Learning
          </p>

        </div>

        {/* DESIGN */}

        <div className="skills-column">

          <h2>
            Design
          </h2>

          <a
            href="https://www.youtube.com/results?search_query=blender+tutorial"
            target="_blank"
            rel="noreferrer"
          >
            Blender →
          </a>

          <p>
            3D Design Learning
          </p>

          <a
            href="https://www.youtube.com/results?search_query=autocad+course"
            target="_blank"
            rel="noreferrer"
          >
            AutoCAD →
          </a>

          <p>
            Architecture & Drawing
          </p>

          <a
            href="https://www.youtube.com/results?search_query=graphic+design+course"
            target="_blank"
            rel="noreferrer"
          >
            Graphic Design →
          </a>

          <p>
            UI UX & Creative Design
          </p>

        </div>

        {/* BUSINESS */}

        <div className="skills-column">

          <h2>
            Business
          </h2>

          <a
            href="https://www.youtube.com/results?search_query=pmp+certification+course"
            target="_blank"
            rel="noreferrer"
          >
            PMP Certification →
          </a>

          <p>
            Project Management Learning
          </p>

          <a
            href="https://www.youtube.com/results?search_query=power+bi+course"
            target="_blank"
            rel="noreferrer"
          >
            Microsoft Power BI →
          </a>

          <p>
            Business Analytics Learning
          </p>

          <a
            href="https://www.youtube.com/results?search_query=business+management+course"
            target="_blank"
            rel="noreferrer"
          >
            Business Management →
          </a>

          <p>
            Startup & Company Growth
          </p>

        </div>

      </div>

    </div>

  );
}

export default PopularSkills;