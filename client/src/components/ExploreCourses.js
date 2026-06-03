import React from "react";

import {
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import "./ExploreCourses.css";

function ExploreCourses() {

  const courses = [

    {
      title: "Artificial Intelligence",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Full Stack Development",
      price: "₹699",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Cyber Security",
      price: "₹599",
      image:
        "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Cloud Computing",
      price: "₹799",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "React JS",
      price: "₹399",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Data Science",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    },

  ];

  return (

    <div className="explore-page">

      {/* HERO BANNER */}

      <div className="explore-banner">

        <div className="banner-overlay">

          <div className="banner-left">

            <h1>
              Upgrade Your Skills
              With Zero-Mind
            </h1>

            <p>
              Learn trending technologies
              from industry experts and
              become job ready with
              professional certification
              courses.
            </p>

          </div>

         
        </div>

      </div>

      {/* COURSES */}

      <div className="courses-section">

        <h2>
          Trending Courses
        </h2>

        <div className="courses-grid">

          {courses.map(
            (course, index) => (

              <div
                className="course-card"
                key={index}
              >

                <img
                  src={course.image}
                  alt={course.title}
                />

                <div className="course-content">

                  <h3>
                    {course.title}
                  </h3>

                  <div className="rating">

                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />

                    <span>
                      (4.9)
                    </span>

                  </div>

                  <div className="course-bottom">

                    <h4>
                      {course.price}
                    </h4>

                    <button>

                      <FaShoppingCart />

                    </button>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </div>

  );

}

export default ExploreCourses;