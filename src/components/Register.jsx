import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    std: "",
    loc: "",
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const input = (e) => {
    const { name, value } = e.target;
    setStudent((old) => ({ ...old, [name]: value }));
  };

  const register = (e) => {
    e.preventDefault();
    setMessage("");

    for (let key in student) {
      if (!student[key].trim()) {
        setMessage("❌ Please fill all fields!");
        return;
      }
    }

    axios
      .post("http://localhost:8080/save", student)
      .then(() => {
        setMessage("✅ Registration successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch((err) => {
        setMessage(`❌ ${err.message || "Registration failed!"}`);
      });
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div
        className="card shadow-lg p-5 border-0 bg-light"
        style={{ width: "400px" }}
      >
        <h2 className="text-center text-primary mb-4 fw-bold">
          Create an Account
        </h2>

        {message && (
          <div
            className={`alert ${
              message.startsWith("✅") ? "alert-success" : "alert-danger"
            } text-center py-2`}
          >
            {message}
          </div>
        )}

        <form onSubmit={register}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              value={student.name}
              onChange={input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Roll No</label>
            <input
              type="text"
              name="roll"
              className="form-control"
              placeholder="Enter your roll no"
              value={student.roll}
              onChange={input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Standard</label>
            <input
              type="text"
              name="std"
              className="form-control"
              placeholder="Enter your standard"
              value={student.std}
              onChange={input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="loc"
              className="form-control"
              placeholder="Enter your location"
              value={student.loc}
              onChange={input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter your username"
              value={student.username}
              onChange={input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={student.password}
              onChange={input}
            />
          </div>

          <div className="text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-decoration-none fw-semibold text-primary"
            >
              Login
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
