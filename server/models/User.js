const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: String,

  email: String,

  phone: String,

  userType: String,

  schoolName: String,

  standard: String,

  collegeName: String,

  department: String,

  profession: String,

});

module.exports =
  mongoose.model("User", userSchema);