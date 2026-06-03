import React, { useRef } from "react";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "./Home.css";

function TrendingCourses() {
  const sliderRef = useRef();

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -350,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 350,
      behavior: "smooth",
    });
  };

  const handleCourseClick = (course, index) => {
    localStorage.setItem(
      "selectedCourse",
      JSON.stringify(course)
    );

    if (course.badge === "Premium") {
      window.location.href = "/premium-course";
    } else {
      window.location.href = "/learning";
    }
  };

  const courses = [
    {
      title: "Full Stack Web Development",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      rating: 4.9,
      reviews: "25k",
      badge: "Best Seller",
    },

    {
      title: "Python Programming",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
      rating: 4.8,
      reviews: "18k",
      badge: "Premium",
    },

    {
      title: "Cyber Security",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      rating: 4.7,
      reviews: "20k",
      badge: "Best Seller",
    },

    {
      title: "Data Science Masterclass",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      rating: 4.9,
      reviews: "40k",
      badge: "Premium",
    },

    {
      title: "Cloud Computing AWS",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
      rating: 4.8,
      reviews: "15k",
      badge: "Best Seller",
    },

    {
      title: "Artificial Intelligence",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      rating: 4.9,
      reviews: "32k",
      badge: "Premium",
    },

    {
      title: "UI UX Design",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d",
      rating: 4.6,
      reviews: "11k",
      badge: "Best Seller",
    },

    {
      title: "Machine Learning",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      rating: 4.9,
      reviews: "28k",
      badge: "Premium",
    },

    {
      title: "Java Programming",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      rating: 4.7,
      reviews: "17k",
      badge: "Best Seller",
    },

    {
      title: "React JS Complete Guide",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      rating: 4.9,
      reviews: "50k",
      badge: "Premium",
    },
  ];

  const allCourses = [
    ...courses,
    ...courses,
    ...courses,
  ];

  return (
    <div className="trending-section">

      <div className="trending-header">

        <div>
          <h1>Trending Courses</h1>

          <p>
            Discover the most popular
            technology and certification
            courses trending worldwide.
          </p>
        </div>

        <div className="arrow-buttons">

          <button onClick={scrollLeft}>
            <FaChevronLeft />
          </button>

          <button onClick={scrollRight}>
            <FaChevronRight />
          </button>

        </div>

      </div>

      <div
        className="courses-slider"
        ref={sliderRef}
      >

        {allCourses.map((course, index) => (

          <div
            key={index}
            className="course-card"
            onClick={() =>
              handleCourseClick(
                course,
                index
              )
            }
            style={{
              cursor: "pointer",
            }}
          >

            <img
              src={course.image}
              alt={course.title}
            />

            <div className="course-details">

              <div
                className={
                  course.badge === "Premium"
                    ? "premium-badge"
                    : "best-badge"
                }
              >
                {course.badge}
              </div>

              <h3>{course.title}</h3>

              <div className="rating-section">

                <FaStar className="star-icon" />

                <span>
                  {course.rating}
                </span>

                <p>
                  ({course.reviews} Reviews)
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TrendingCourses;