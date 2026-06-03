import React, { useState, useEffect } from "react";

import {
  FaUser,
  FaArrowRight,
} from "react-icons/fa";

import "./BusinessPage.css";

function BusinessPage() {

  const banners = [

    {
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",

      title:
        "Transform Your Workforce With AI Learning",

      subtitle:
        "Empower your employees with real-world technology skills.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",

      title:
        "Build Future-Ready IT Teams",

      subtitle:
        "Upskill teams with cloud and AI training.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",

      title:
        "Accelerate Business Growth",

      subtitle:
        "Modern learning solutions for enterprises.",
    },

  ];

  const [currentSlide, setCurrentSlide] =
    useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>

        prev === banners.length - 1
          ? 0
          : prev + 1

      );

    }, 4000);

    return () =>
      clearInterval(interval);

  }, [banners.length]);

  return (

    <div className="business-page">

      {/* NAVBAR */}

      <nav className="business-navbar">

        <div className="business-logo">
          ZeroMind Business
        </div>

        <ul className="business-links">

          <li>What We Do</li>

          <li>How We Do</li>

          <li>Resources</li>

          <li>Plans</li>

          <li>AI Transformation</li>

        </ul>

        <div className="business-right">

          <FaUser className="business-user" />

          <button className="business-btn">

            Get Started

            <FaArrowRight />

          </button>

        </div>

      </nav>

      {/* BANNER */}

      <div className="business-banner">

        <img
          src={banners[currentSlide].image}
          alt="banner"
        />

        <div className="banner-overlay">

          <h1>
            {banners[currentSlide].title}
          </h1>

          <p>
            {banners[currentSlide].subtitle}
          </p>

          <button>
            Explore Solutions
          </button>

        </div>

      </div>

    </div>

  );
}

export default BusinessPage;