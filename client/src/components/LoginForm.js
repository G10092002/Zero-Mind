import React, { useState } from "react";

import axios from "axios";

import "./Home.css";

function LoginForm({ closeForm }) {

  const [formData, setFormData] =
    useState({

      name: "",

      email: "",

      phone: "",

      userType: "",

      schoolName: "",

      standard: "",

      collegeName: "",

      department: "",

      profession: "",

    });

  // HANDLE INPUT

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  // HANDLE SUBMIT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/register",
        formData
      );

      console.log(response.data);

      alert("Login Successful");

      closeForm();

    } catch (error) {

      console.log(error);

      alert("Error Saving Data");

    }

  };

  return (

    <div className="login-overlay">

      <form
        className="login-form"
        onSubmit={handleSubmit}
      >

        <h1>
          Welcome To Zero-Mind
        </h1>

        {/* NAME */}

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          required
        />

        {/* EMAIL */}

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        {/* PHONE */}

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone Number"
          onChange={handleChange}
          required
        />

        {/* USER TYPE */}

        <select
          name="userType"
          onChange={handleChange}
          required
        >

          <option value="">
            Select User Type
          </option>

          <option value="School Student">
            School Student
          </option>

          <option value="College Student">
            College Student
          </option>

          <option value="Employee">
            Employee
          </option>

        </select>

        {/* SCHOOL STUDENT */}

        {formData.userType ===
          "School Student" && (

          <>

            <input
              type="text"
              name="schoolName"
              placeholder="School Name"
              onChange={handleChange}
            />

            <input
              type="text"
              name="standard"
              placeholder="Which Standard?"
              onChange={handleChange}
            />

          </>

        )}

        {/* COLLEGE STUDENT */}

        {formData.userType ===
          "College Student" && (

          <>

            <input
              type="text"
              name="collegeName"
              placeholder="College Name"
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              onChange={handleChange}
            />

          </>

        )}

        {/* EMPLOYEE */}

        {formData.userType ===
          "Employee" && (

          <select
            name="profession"
            onChange={handleChange}
          >

            <option value="">
              Select Profession
            </option>

            <option value="IT Sector">
              IT Sector
            </option>

            <option value="Banking">
              Banking
            </option>

            <option value="Marketing">
              Marketing
            </option>

            <option value="Teaching">
              Teaching
            </option>

          </select>

        )}

        {/* BUTTON */}

        <button type="submit">

          Log In

        </button>

      </form>

    </div>
  );
}

export default LoginForm;