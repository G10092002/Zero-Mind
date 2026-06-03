import React, { useRef, useState } from "react";

import {
  FaChevronLeft,
  FaChevronRight,
  FaStar,
} from "react-icons/fa";

import "./Home.css";

function CategoryCourses() {

  const sliderRef = useRef();

  const [activeCategory, setActiveCategory] =
    useState("Artificial Intelligence");

  const categories = [
    "Artificial Intelligence",
    "Python",
    "Digital Marketing",
    "AI Agents & Agentic AI",
    "Amazon AWS",
    "Microsoft Excel",
  ];

  const courses = [

    {
      title: "AWS Cloud Practitioner",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
      rating: 4.9,
      reviews: "35k",
      badge: "Best Seller",
    },

    {
      title: "Advanced Networking",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      rating: 4.8,
      reviews: "20k",
      badge: "Premium",
    },

    {
      title: "Digital Marketing Pro",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      rating: 4.7,
      reviews: "17k",
      badge: "Best Seller",
    },

    {
      title: "Python Bootcamp",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop",
      rating: 4.9,
      reviews: "50k",
      badge: "Premium",
    },

    {
      title: "AI Agent Development",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
      rating: 4.8,
      reviews: "30k",
      badge: "Premium",
    },

    {
      title: "Excel Data Analytics",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      rating: 4.6,
      reviews: "12k",
      badge: "Best Seller",
    },

    {
      title: "Cyber Security Expert",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
      rating: 4.9,
      reviews: "28k",
      badge: "Premium",
    },

    {
      title: "Full Stack Development",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
      rating: 4.8,
      reviews: "45k",
      badge: "Best Seller",
    },

    {
      title: "SEO Marketing Strategy",
      image:
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
      rating: 4.7,
      reviews: "18k",
      badge: "Premium",
    },

    {
      title: "DevOps Engineering",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
      rating: 4.9,
      reviews: "38k",
      badge: "Best Seller",
    },

  ];

  const moveLeft = () => {
    sliderRef.current.scrollBy({
      left: -350,
      behavior: "smooth",
    });
  };

  const moveRight = () => {
    sliderRef.current.scrollBy({
      left: 350,
      behavior: "smooth",
    });
  };

  return (

    <div className="category-course-section">

      {/* HEADER */}

      <div className="category-header">

        <h1>
          Explore Top Categories
        </h1>

        <p>
          Master trending technologies
          and future-ready certification
          programs with Zero-Mind.
        </p>

      </div>

      {/* CATEGORY BUTTONS */}

      <div className="category-buttons">

        {categories.map((item, index) => (

          <button
            key={index}
            className={
              activeCategory === item
                ? "active-category"
                : ""
            }
            onClick={() =>
              setActiveCategory(item)
            }
          >
            {item}
          </button>

        ))}

      </div>

      {/* ARROWS */}

      <div className="category-arrows">

        <button onClick={moveLeft}>
          <FaChevronLeft />
        </button>

        <button onClick={moveRight}>
          <FaChevronRight />
        </button>

      </div>

      {/* COURSE SLIDER */}

      <div
        className="category-slider"
        ref={sliderRef}
      >

        {courses.map((course, index) => (

          <div
            className="category-course-card"
            key={index}
          >

            <img
              src={course.image}
              alt={course.title}
            />

            <div className="category-course-content">

              <div
                className={
                  course.badge === "Premium"
                    ? "premium-badge"
                    : "best-badge"
                }
              >
                {course.badge}
              </div>

              <h3>
                {course.title}
              </h3>

              <div className="course-rating">

                <FaStar className="course-star" />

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

export default CategoryCourses;