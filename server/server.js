const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors());

app.use(express.json());

/* ================= MONGODB CONNECTION ================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log("MongoDB Connected");

  })
  .catch((error) => {

    console.log(error);

  });

/* ================= USER SCHEMA ================= */

const userSchema = new mongoose.Schema({

  username: String,

  password: String,

  email: String,

  phone: String,

});

/* ================= MODEL ================= */

const User = mongoose.model(
  "users",
  userSchema
);

/* ================= REGISTER API ================= */

app.post("/register", async (req, res) => {

  try {

    const {

      username,

      password,

      email,

      phone,

    } = req.body;

    /* CHECK EMAIL ALREADY EXISTS */

    const existingUser =
      await User.findOne({

        email: email,

      });

    if (existingUser) {

      return res.status(400).json({

        message:
          "Email already registered",

      });

    }

    /* CREATE USER */

    const newUser = new User({

      username,

      password,

      email,

      phone,

    });

    await newUser.save();

    res.status(200).json({

      message:
        "Signup Successful",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }

});

/* ================= LOGIN API ================= */

app.post("/login", async (req, res) => {

  try {

    const {

      email,

      password,

    } = req.body;

    /* CHECK USER */

    const user =
      await User.findOne({

        email: email,

        password: password,

      });

    /* INVALID USER */

    if (!user) {

      return res.status(401).json({

        message:
          "Invalid Email or Password",

      });

    }

    /* LOGIN SUCCESS */

    res.status(200).json({

      message:
        "Login Successful",

      user,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Login Failed",

    });

  }

});

/* ================= PORT ================= */

const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});