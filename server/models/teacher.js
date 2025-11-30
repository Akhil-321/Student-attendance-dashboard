const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  TeacherName: String,

  email: String,
  password: String,
});

const TeacherModel = mongoose.model("teacher", teacherSchema);

module.exports = TeacherModel;
