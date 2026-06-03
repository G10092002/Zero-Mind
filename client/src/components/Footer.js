import React from "react";
import "./Footer.css";

function Footer() {

  return (

    <div className="footer">

      {/* TOP COMPANY BAR */}

      <div className="footer-top">

        <h2>
          Top companies choose Zero-Mind Business to build modern IT and AI career skills.
        </h2>

        <div className="company-logos">

          

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt=""
          />

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
            alt=""
          />

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
            alt=""
          />

        </div>

      </div>

      {/* FOOTER CONTENT */}

      <div className="footer-content">

        {/* COLUMN 1 */}

        <div className="footer-column">

          <h3>
            In-demand Careers
          </h3>

          <a href="https://www.youtube.com/results?search_query=data+scientist+course" target="_blank" rel="noreferrer">
            Data Scientist
          </a>

          <a href="https://www.youtube.com/results?search_query=full+stack+developer+course" target="_blank" rel="noreferrer">
            Full Stack Developer
          </a>

          <a href="https://www.youtube.com/results?search_query=cloud+engineer+course" target="_blank" rel="noreferrer">
            Cloud Engineer
          </a>

          <a href="https://www.youtube.com/results?search_query=project+manager+course" target="_blank" rel="noreferrer">
            Project Manager
          </a>

          <a href="https://www.youtube.com/results?search_query=game+developer+course" target="_blank" rel="noreferrer">
            Game Developer
          </a>

        </div>

        {/* COLUMN 2 */}

        <div className="footer-column">

          <h3>
            Web Development
          </h3>

          <a href="https://www.youtube.com/results?search_query=react+js+course" target="_blank" rel="noreferrer">
            React JS
          </a>

          <a href="https://www.youtube.com/results?search_query=javascript+course" target="_blank" rel="noreferrer">
            JavaScript
          </a>

          <a href="https://www.youtube.com/results?search_query=node+js+course" target="_blank" rel="noreferrer">
            Node JS
          </a>

          <a href="https://www.youtube.com/results?search_query=angular+course" target="_blank" rel="noreferrer">
            Angular
          </a>

          <a href="https://www.youtube.com/results?search_query=java+course" target="_blank" rel="noreferrer">
            Java
          </a>

        </div>

        {/* COLUMN 3 */}

        <div className="footer-column">

          <h3>
            IT Certifications
          </h3>

          <a href="https://www.youtube.com/results?search_query=aws+certification" target="_blank" rel="noreferrer">
            Amazon AWS
          </a>

          <a href="https://www.youtube.com/results?search_query=azure+certification" target="_blank" rel="noreferrer">
            Azure Fundamentals
          </a>

          <a href="https://www.youtube.com/results?search_query=cyber+security+course" target="_blank" rel="noreferrer">
            Cyber Security
          </a>

          <a href="https://www.youtube.com/results?search_query=kubernetes+course" target="_blank" rel="noreferrer">
            Kubernetes
          </a>

          <a href="https://www.youtube.com/results?search_query=devops+course" target="_blank" rel="noreferrer">
            DevOps
          </a>

        </div>

        {/* COLUMN 4 */}

        <div className="footer-column">

          <h3>
            AI & Data Science
          </h3>

          <a href="https://www.youtube.com/results?search_query=machine+learning+course" target="_blank" rel="noreferrer">
            Machine Learning
          </a>

          <a href="https://www.youtube.com/results?search_query=deep+learning+course" target="_blank" rel="noreferrer">
            Deep Learning
          </a>

          <a href="https://www.youtube.com/results?search_query=chatgpt+course" target="_blank" rel="noreferrer">
            ChatGPT
          </a>

          <a href="https://www.youtube.com/results?search_query=python+course" target="_blank" rel="noreferrer">
            Python
          </a>

          <a href="https://www.youtube.com/results?search_query=data+analytics+course" target="_blank" rel="noreferrer">
            Data Analytics
          </a>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="footer-bottom">

        <div className="footer-logo">
          Zero-Mind
        </div>

        <p>
          © 2026 Zero-Mind, Inc.
        </p>

      </div>

    </div>

  );
}

export default Footer;