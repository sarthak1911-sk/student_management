import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [student, setStudent] = useState({
    username: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const input = (e) => {
    const { name, value } = e.target;
    setStudent((old) => ({ ...old, [name]: value }));
  };

  const login = (e) => {
    e.preventDefault();
    setErrorMsg("");
    axios
      .post("http://localhost:8080/login", {
        username: student.username,
        password: student.password,
      })
      .then((response) => {
        if (response.data && response.data.id) {
          setErrorMsg(
            "✅ Registration successful! Redirecting to Dashboard..."
          );
          setTimeout(() => navigate("/dashboard"), 1500);
        } else {
          setErrorMsg("❌ Invalid username or password");
        }
      })
      .catch(() => {
        setErrorMsg("⚠️ Something went wrong. Please try again.");
      });
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div
        className="card shadow-lg p-5 border-0 bg-light"
        style={{ width: "400px" }}
      >
        <h2 className="text-center text-primary mb-4 fw-bold">Login</h2>

        {errorMsg && (
          <div
            className={`alert ${
              errorMsg.startsWith("✅") ? "alert-success" : "alert-danger"
            } text-center py-2`}
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={login}>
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
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-decoration-none fw-semibold text-primary"
            >
              Register
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
