import React, { useEffect, useState } from "react";

import "./CourseSuggestionPopup.css";

function CourseSuggestionPopup() {

  const [showPopup, setShowPopup] =
    useState(false);

  const suggestions = [

    {
      title: "AI & Machine Learning",
      desc: "Trending future technology course",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Full Stack Development",
      desc: "Become modern web developer",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Cyber Security",
      desc: "Protect systems from hackers",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    },

  ];

  const randomCourse =
    suggestions[
      Math.floor(
        Math.random() *
        suggestions.length
      )
    ];

  useEffect(() => {

    const timer =
      setTimeout(() => {

        setShowPopup(true);

      }, 3000);

    return () =>
      clearTimeout(timer);

  }, []);

  if (!showPopup) return null;

  return (

    <div className="course-popup">

      <button
        className="popup-close"
        onClick={() =>
          setShowPopup(false)
        }
      >
        ✕
      </button>

      <img
        src={randomCourse.image}
        alt="course"
      />

      <div className="popup-content">

        <h3>
          Recommended For You
        </h3>

        <h2>
          {randomCourse.title}
        </h2>

        <p>
          {randomCourse.desc}
        </p>

        <button>
          Explore Course
        </button>

      </div>

    </div>

  );

}

export default CourseSuggestionPopup;