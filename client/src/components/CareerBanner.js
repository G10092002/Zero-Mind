import React from "react";
import "./CareerBanner.css";

function CareerBanner() {

  const careers = [

    {
      title: "Cloud Engineer",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      rating: "4.7",
      reviews: "327K ratings",
      hours: "29.1 total hours",
      link: "/cloud-engineer",
    },

    {
      title: "Data Scientist",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
      rating: "4.6",
      reviews: "227K ratings",
      hours: "47.1 total hours",
      link: "/data-scientist",
    },

    {
      title: "Digital Marketer",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
      rating: "4.8",
      reviews: "139K ratings",
      hours: "28.4 total hours",
      link: "/digital-marketer",
    },

  ];

  const handleCareerClick = (link) => {
    window.location.href = link;
  };

  return (

    <div className="career-section">

      <h1>
        Ready to reimagine your career?
      </h1>

      <p>
        Get the skills and real-world experience
        employers want with Career Accelerators.
      </p>

      <div className="career-cards">

        {careers.map((item, index) => (

          <div
            className="career-card"
            key={index}
            onClick={() =>
              handleCareerClick(item.link)
            }
            style={{
              cursor: "pointer",
              transition: "0.3s"
            }}
          >

            <div className="image-wrapper">

              <img
                src={item.image}
                alt={item.title}
              />

            </div>

            <h2>
              {item.title}
            </h2>

            <div className="career-info">

              <span>
                ⭐ {item.rating}
              </span>

              <span>
                {item.reviews}
              </span>

              <span>
                {item.hours}
              </span>

            </div>

          </div>

        ))}

      </div>

      <button
        className="career-btn"
        onClick={() =>
          handleCareerClick(
            "/career-accelerators"
          )
        }
      >
        All Career Accelerators →
      </button>

    </div>

  );
}

export default CareerBanner;