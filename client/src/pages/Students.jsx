/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import axios from "axios";

function Students() {
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:5000/students")
      .then((result) => {
        console.log(result);
        if (result.data !== "Success") {
          navigate("/login");
          // console.log("Authorized");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    if (!name) {
      alert("Please enter the student name");
      return;
    }

    await fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    setName("");
    fetchStudents();
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "Present" ? "Absent" : "Present";

    await fetch(`http://localhost:5000/api/students/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    fetchStudents();
  };

  return (
    <div>
      <h2>Welcome to Student Attendance Dashboard</h2>

      {/* <Input
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /> */}

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter new student name"
        style={{ width: "300px" }}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* <Button onClick={handleSubmit}>Submit</Button> */}

      <button className="btn btn-success me-2" onClick={handleSubmit}>
        Submit
      </button>

      <br />
      <br />

      {/* <Button onClick={() => navigate("/summary")}>Go to Summary</Button> */}

      <button className="btn btn-info" onClick={() => navigate("/summary")}>
        Go to Summary
      </button>

      <hr />

      <h3>Student List</h3>

      <table
        cellPadding="10"
        style={{
          border: "1px solid black",
          borderCollapse: "collapse",
          width: "50%",
          textAlign: "center",
          marginBottom: "5px",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid black" }}>S.No</th>
            <th style={{ border: "1px solid black" }}>Student Name</th>
            <th style={{ border: "1px solid black" }}>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((stu, index) => (
            <tr key={stu._id}>
              <td style={{ border: "1px solid black" }}>{index + 1}</td>
              <td style={{ border: "1px solid black" }}>{stu.name}</td>

              <td style={{ border: "1px solid black" }}>
                <button
                  onClick={() => toggleStatus(stu._id, stu.status)}
                  style={{
                    backgroundColor: stu.status === "Present" ? "green" : "red",
                    color: "white",
                    padding: "6px 12px",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "4px",
                  }}
                >
                  {stu.status}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
