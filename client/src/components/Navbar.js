import React, { useState } from "react";
import axios from "axios";

import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaChevronRight,
  FaGoogle,
  FaFacebook,
  FaApple,
} from "react-icons/fa";

import "./Home.css";
import "./LoginModern.css";

function Navbar() {

  /* ================= STATES ================= */

  const [showMenu, setShowMenu] =
    useState(false);

  const [selectedCourse, setSelectedCourse] =
    useState("AI Fundamentals");

  const [showCertificateMenu, setShowCertificateMenu] =
    useState(false);

  const [selectedCertificate, setSelectedCertificate] =
    useState("AWS Certification");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [showSearchResults, setShowSearchResults] =
    useState(false);

  const [showTeachMenu, setShowTeachMenu] =
    useState(false);

  const [selectedTeach, setSelectedTeach] =
    useState("Become AI Mentor");

  const [showLogin, setShowLogin] =
    useState(false);

  const [showSignup, setShowSignup] =
    useState(false);

  const [showProfile, setShowProfile] =
    useState(false);

  const [savedUser, setSavedUser] =
    useState(null);

  /* ================= LOGIN DATA ================= */

  const [formData, setFormData] =
    useState({

      email: "",

      password: "",

    });

  /* ================= SIGNUP DATA ================= */

  const [signupData, setSignupData] =
    useState({

      username: "",

      password: "",

      email: "",

      phone: "",

    });

  /* ================= COURSES ================= */

  const courses = [

    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Python Full Course",
    "Java Programming",
    "React JS",
    "Node JS",
    "MongoDB",
    "Cyber Security",
    "Cloud Computing",
    "AWS Certification",
    "DevOps",
    "Networking",
    "Data Science",
    "Prompt Engineering",
    "Digital Marketing",
    "Excel Automation",
    "Full Stack Development",
    "UI UX Design",
    "Software Testing",
    "Docker",
    "Kubernetes",
    "Flutter Development",

  ];

  const teachingWays = [

    "Become AI Mentor",
    "Teach Web Development",
    "Teach Cloud Computing",
    "Teach Cyber Security",
    "Teach Python Programming",
    "Teach Data Science",
    "Teach AWS",
    "Teach UI UX Design",
    "Teach Digital Marketing",
    "Teach Machine Learning",

  ];

  const filteredCourses =
    courses.filter((course) =>
      course
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  /* ================= INPUT CHANGE ================= */

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  const handleSignupChange = (e) => {

    setSignupData({

      ...signupData,

      [e.target.name]:
        e.target.value,

    });

  };

  /* ================= SIGNUP ================= */

  const handleSignupSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/register",
        signupData
      );

      alert("Signup Successful");

      setShowSignup(false);

      setShowLogin(true);

    } catch (error) {

      console.log(error);

      alert("Signup Failed");

    }

  };

  /* ================= LOGIN ================= */

  const handleLoginSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const response =
          await axios.post(

            "http://localhost:5000/login",

            {

              email: formData.email,

              password:
                formData.password,

            }

          );

        alert(
          response.data.message
        );

        setSavedUser(
          response.data.user
        );

        setShowLogin(false);

      } catch (error) {

        console.log(error);

        alert(

          error.response?.data
            ?.message ||

          "Login Failed"

        );

      }

    };

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">
        Zero-Mind
      </div>

      {/* CENTER NAVBAR */}

      <div className="navbar-center">

        <ul className="nav-links">

          {/* FIND COURSE */}

        <li
  className="find-course-wrapper"
  onMouseEnter={() => setShowMenu(true)}
>

            Find Course

            {showMenu && (

              <div
  className="mega-menu"
  onMouseEnter={() =>
    setShowMenu(true)
  }
  onMouseLeave={() =>
    setShowMenu(false)
  }
>

                <div className="menu-card">

                  <h2>
                    New & Featured
                  </h2>

                  <p>
                    Learn Modern Technologies
                  </p>

                  {[
                    "AI Fundamentals",
                    "Machine Learning",
                    "Deep Learning",
                    "Prompt Engineering",
                  ].map(
                    (item, index) => (

                      <div
                        key={index}
                        className="menu-item"
                        onMouseEnter={() =>
                          setSelectedCourse(item)
                        }
                      >

                        {item}

                        <FaChevronRight />

                      </div>

                    )
                  )}

                </div>

                <div className="menu-card">

                  <h2>
                    {selectedCourse}
                  </h2>

                  <a
                    href={`https://www.youtube.com/results?search_query=${selectedCourse}`}
                    target="_blank"
                    rel="noreferrer"
                    className="topic-link"
                  >
                    Full Course Videos
                  </a>

                  <a
                    href={`https://www.youtube.com/results?search_query=${selectedCourse}+projects`}
                    target="_blank"
                    rel="noreferrer"
                    className="topic-link"
                  >
                    Real Time Projects
                  </a>

                  <a
                    href={`https://www.youtube.com/results?search_query=${selectedCourse}+interview`}
                    target="_blank"
                    rel="noreferrer"
                    className="topic-link"
                  >
                    Interview Questions
                  </a>

                </div>

              </div>

            )}

          </li>

      <li
  className="find-course-wrapper"
  onMouseEnter={() => setShowCertificateMenu(true)}
  onMouseLeave={() => setShowCertificateMenu(false)}
>
  Get Certified

  {showCertificateMenu && (
    <div
      className="mega-menu"
      onMouseEnter={() => setShowCertificateMenu(true)}
      onMouseLeave={() => setShowCertificateMenu(false)}
    >
      <div className="menu-card">
        <h2>Certification Courses</h2>

        {[
          "AWS Certification",
          "Python Certification",
          "AI Certification",
          "Cyber Security",
          "Networking",
          "DevOps",
        ].map((item, index) => (
          <div
            key={index}
            className="menu-item"
            onMouseEnter={() =>
              setSelectedCertificate(item)
            }
          >
            {item}
            <FaChevronRight />
          </div>
        ))}
      </div>

      <div className="menu-card">
        <h2>{selectedCertificate}</h2>

        <a
          href={`https://www.youtube.com/results?search_query=${selectedCertificate}`}
          target="_blank"
          rel="noreferrer"
          className="topic-link"
        >
          Certification Videos
        </a>

        <a
          href={`https://www.youtube.com/results?search_query=${selectedCertificate}+exam`}
          target="_blank"
          rel="noreferrer"
          className="topic-link"
        >
          Exam Preparation
        </a>

        <a
          href={`https://www.youtube.com/results?search_query=${selectedCertificate}+practice`}
          target="_blank"
          rel="noreferrer"
          className="topic-link"
        >
          Practice Questions
        </a>

        <a
          href={`https://www.youtube.com/results?search_query=${selectedCertificate}+roadmap`}
          target="_blank"
          rel="noreferrer"
          className="topic-link"
        >
          Certification Roadmap
        </a>
      </div>
    </div>
  )}
</li>

        </ul>

        {/* SEARCH */}

        <div className="search-container">

          <div className="search-box">

            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="What Learning Today?"
              value={searchTerm}
              onChange={(e) => {

                setSearchTerm(
                  e.target.value
                );

                setShowSearchResults(true);

              }}
            />

          </div>

          {/* SEARCH RESULTS */}

          {showSearchResults &&
            searchTerm && (

              <div className="search-results">

                {filteredCourses.map(
                  (course, index) => (

                    <a
                      key={index}
                      href={`https://www.youtube.com/results?search_query=${course}`}
                      target="_blank"
                      rel="noreferrer"
                      className="search-item"
                    >

                      {course}

                    </a>

                  )
                )}

              </div>

            )}

        </div>

      </div>

      {/* RIGHT NAV */}

      <ul className="nav-right">

        <li>

          <a
            href="/business"
            style={{
              textDecoration:
                "none",
              color: "white",
            }}
          >
            Zero Mind Business
          </a>

        </li>

        {/* TEACH */}

        <li
          className="find-course-wrapper"
          onMouseEnter={() =>
            setShowTeachMenu(true)
          }
          onMouseLeave={() =>
            setShowTeachMenu(false)
          }
        >

          Teach on Zero Mind

          {showTeachMenu && (

            <div
              className="mega-menu"
              onMouseEnter={() =>
                setShowTeachMenu(true)
              }
              onMouseLeave={() =>
                setShowTeachMenu(false)
              }
            >

              <div className="menu-card">

                <h2>
                  Teaching Categories
                </h2>

                {teachingWays.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="menu-item"
                      onMouseEnter={() =>
                        setSelectedTeach(item)
                      }
                    >

                      {item}

                      <FaChevronRight />

                    </div>

                  )
                )}

              </div>

              <div className="menu-card">

                <h2>
                  {selectedTeach}
                </h2>

                <div className="teach-slot">

                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                    alt="teach"
                  />

                  <h3>
                    Become Instructor
                  </h3>

                  <a
                    href={`https://www.youtube.com/results?search_query=${selectedTeach}`}
                    target="_blank"
                    rel="noreferrer"
                    className="learn-btn"
                  >

                    Learn More

                  </a>

                </div>

              </div>

            </div>

          )}

        </li>

        {/* CART */}

        <li>
          <FaShoppingCart className="icon" />
        </li>

        {/* SIGNUP */}

        <li
          className="signup-btn"
          onClick={() =>
            setShowSignup(true)
          }
        >
          Sign Up
        </li>

        {/* LOGIN */}

        <li
          className="login-btn"
          onClick={() =>
            setShowLogin(true)
          }
        >
          Log In
        </li>

        {/* PROFILE */}

        <li
          onClick={() =>
            setShowProfile(
              !showProfile
            )
          }
        >

          <FaUser className="icon" />

        </li>

      </ul>

      {/* PROFILE */}

      {showProfile &&
        savedUser && (

          <div className="profile-card">

            <h2>
              User Details
            </h2>

            <p>
              <strong>
                Username:
              </strong>

              {savedUser.username}
            </p>

            <p>
              <strong>
                Email:
              </strong>

              {savedUser.email}
            </p>

          </div>

        )}

      {/* SIGNUP MODAL */}

      {showSignup && (

        <div className="login-overlay">

          <div className="modern-login">

            <button
              className="close-btn"
              onClick={() =>
                setShowSignup(false)
              }
            >
              ✕
            </button>

            <h1>
              Create Account
            </h1>

            <form
              onSubmit={handleSignupSubmit}
            >

              <input
                type="text"
                name="username"
                placeholder="Create Username"
                onChange={handleSignupChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Create Password"
                onChange={handleSignupChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Mail ID"
                onChange={handleSignupChange}
                required
              />

              <input
                type="number"
                name="phone"
                placeholder="Enter Phone Number"
                onChange={handleSignupChange}
                required
              />

              <button
                type="submit"
                className="submit-btn"
              >
                Create Account
              </button>

            </form>

            <div className="social-login">

              <button className="social-btn">
                <FaGoogle />
              </button>

              <button className="social-btn">
                <FaFacebook />
              </button>

              <button className="social-btn">
                <FaApple />
              </button>

            </div>

          </div>

        </div>

      )}

      {/* LOGIN MODAL */}

      {showLogin && (

        <div className="pro-login-overlay">

          <div className="pro-login-box">

            <button
              className="pro-close-btn"
              onClick={() =>
                setShowLogin(false)
              }
            >
              ✕
            </button>

            <h1>
              Welcome Back
            </h1>

            <p>
              Continue learning with Zero-Mind
            </p>

            <form
              className="pro-login-form"
              onSubmit={handleLoginSubmit}
            >

              <input
                type="email"
                name="email"
                placeholder="Enter Your Mail ID"
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                onChange={handleChange}
                required
              />

              <button type="submit">
                Log In
              </button>

            </form>

          </div>

        </div>

      )}

    </nav>

  );

}

export default Navbar;