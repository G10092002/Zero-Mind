import React from "react";
import "./Home.css";

function LearningSection() {

  const cards = [
    {
      title: "Generative AI",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
      link: "/ai-courses",
    },

    {
      title: "IT Certifications",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
      link: "/certification-courses",
    },

    {
      title: "Data Science",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      link: "/data-science-courses",
    },
  ];

  const handleArrowClick = (e, link) => {
    e.stopPropagation();
    window.location.href = link;
  };

  return (
    <div className="learning-section">

      <div className="learning-left">

        <h1>
          Learn <span>essential</span>
          <br />
          career and life skills
        </h1>

        <p>
          Zero-Mind helps you build
          in-demand skills faster and
          advance your career with
          modern learning experiences.
        </p>

      </div>

      <div className="learning-right">

        {cards.map((card, index) => (

          <div
            className="learning-card"
            key={index}
          >

            <img
              src={card.image}
              alt={card.title}
            />

            <div className="card-content">

              <h3>{card.title}</h3>

              <span
                className="arrow-btn"
                onClick={(e) =>
                  handleArrowClick(
                    e,
                    card.link
                  )
                }
              >
                →
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default LearningSection;