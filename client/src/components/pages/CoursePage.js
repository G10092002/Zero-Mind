import React, { useState } from "react";
import "./CoursesPage.css";
import { useNavigate } from "react-router-dom";
function CoursesPage() {

  const [cart, setCart] = useState([]);

  const courses = [

    {
      id: 1,
      title: "Artificial Intelligence",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    },

    {
      id: 2,
      title: "Full Stack Development",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    },

    {
      id: 3,
      title: "Cyber Security",
      price: 1799,
      image:
        "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    },

    {
      id: 4,
      title: "Cloud Computing",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    },

    {
      id: 5,
      title: "Data Science",
      price: 2199,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    },

    {
      id: 6,
      title: "React JS",
      price: 1599,
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },

  ];

  const addToCart = (course) => {

    setCart([...cart, course]);

    alert("Course Added To Cart");

  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (

    <div className="courses-page">

      {/* NAVBAR */}

      <div className="courses-navbar">

        <h1>
          Zero-Mind Courses
        </h1>

        <div className="cart-section">

          🛒 Cart ({cart.length})

        </div>

      </div>

      {/* COURSE GRID */}

      <div className="courses-grid">

        {courses.map((course) => (

          <div
            className="course-card"
            key={course.id}
          >

            <img
              src={course.image}
              alt=""
            />

            <h2>
              {course.title}
            </h2>

            <p>
              ₹ {course.price}
            </p>

            <button
              onClick={() =>
                addToCart(course)
              }
            >
              Add To Cart
            </button>

          </div>

        ))}

      </div>

      {/* CART AREA */}

      <div className="checkout-section">

        <h2>
          Checkout Courses
        </h2>

        {cart.map((item, index) => (

          <div
            className="checkout-item"
            key={index}
          >

            <span>
              {item.title}
            </span>

            <span>
              ₹ {item.price}
            </span>

          </div>

        ))}

        <h3>
          Total : ₹ {totalAmount}
        </h3>

        <button
          className="payment-btn"
          onClick={() =>
            alert(
              "Payment Successful"
            )
          }
        >
          Proceed To Payment
        </button>

      </div>

    </div>

  );
}

export default CoursesPage;