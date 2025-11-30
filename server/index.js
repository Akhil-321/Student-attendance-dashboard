const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const TeacherModel = require("./models/teacher");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "PUT", "POST"],
    credentials: true,
  })
);
app.use(cookieParser());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/school")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  status: {
    type: String,
    default: "Absent",
  },
});

const verifyUser = (req, res, next) => {
  const token = req.cookies.token;
  // console.log(token);
  if (!token) {
    return res.json("The token was Not avilable");
  } else {
    jwt.verify(token, "jwt-secret-key", (err, decode) => {
      if (err) return res.json("Token is wrong");
      next();
    });
  }
};

app.get("/students", verifyUser, (req, res) => {
  return res.json("Success");
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  TeacherModel.findOne({ email: email }).then((user) => {
    if (user) {
      bcrypt.compare(password, user.password, (err, response) => {
        if (response) {
          const token = jwt.sign({ email: user.email }, "jwt-secret-key", {
            expiresIn: "1d",
          });
          res.cookie("token", token);
          res.json("Success");
        } else {
          res.json("the password is incorrect");
        }
      });
    } else {
      res.json("No record existed");
    }
  });
  // TeacherModel.create(req.body)
  //   .then((teachers) => res.json(teachers))
  //   .catch((err) => res.json(err));
});

app.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  bcrypt
    .hash(password, 10)
    .then((hash) => {
      TeacherModel.create({ name, email, password: hash })
        .then((teachers) => res.json(teachers))
        .catch((err) => res.json(err));
    })
    .catch((err) => console.log(err.message));
});

const Student = mongoose.model("Student", studentSchema);
// POST API to add student
app.post("/api/students", async (req, res) => {
  try {
    const newStudent = new Student({
      name: req.body.name,
      status: "Absent",
    });

    await newStudent.save();
    res.json({ success: true, message: "Student added" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/api/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.put("/api/students/:id/status", async (req, res) => {
  const { status } = req.body;

  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(updated);
});
app.get("/api/summary", async (req, res) => {
  const students = await Student.find();

  const total = students.length;
  const present = students.filter((s) => s.status === "Present").length;
  const absent = students.filter((s) => s.status === "Absent").length;

  res.json({ total, present, absent });
});

app.listen(5000, () => console.log("Server running on port 5000"));
