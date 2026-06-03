import React from "react";

import {
  useLocation,
} from "react-router-dom";

import "./CourseCheckout.css";

function CourseCheckout() {

  const location =
    useLocation();

  const course =
    location.state;

  return (

    <div className="checkout-page">

      {/* LEFT */}

      <div className="checkout-left">

        <img
          src={course.image}
          alt=""
        />

        <h1>
          {course.title}
        </h1>

        <p className="mentor">
          Created by Zero-Mind
        </p>

        <div className="rating">

          ⭐ 4.8 Rating

        </div>

        <div className="learn-box">

          <h3>
            What you'll learn
          </h3>

          <ul>

            <li>
              Real-time projects
            </li>

            <li>
              Industry skills
            </li>

            <li>
              Certificate
            </li>

            <li>
              Placement support
            </li>

          </ul>

        </div>

      </div>

      {/* RIGHT */}

      <div className="checkout-right">

        <h2>
          Course Price
        </h2>

        <h1>
          ₹ {course.price}
        </h1>

        <p className="offer">
          🔥 Limited Offer
        </p>

        {/* PAYMENT */}

        <div className="payment-box">

          <h3>
            Payment Method
          </h3>

          <label>

            <input
              type="radio"
              name="payment"
            />

            UPI Payment

          </label>

          <label>

            <input
              type="radio"
              name="payment"
            />

            Credit / Debit Card

          </label>

          <label>

            <input
              type="radio"
              name="payment"
            />

            Net Banking

          </label>

        </div>

        <button className="buy-btn">

          Enroll Now

        </button>

        <p className="secure">

          🔒 Secure Payment

        </p>

      </div>

    </div>

  );

}

export default CourseCheckout;