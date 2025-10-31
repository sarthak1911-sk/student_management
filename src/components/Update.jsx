import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
function Update() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    std: "",
    loc: "",
    username: "",
    password: "",
  });
  const input = (e) => {
    const { name, value } = e.target;
    setStudent((old) => ({ ...old, [name]: value }));
  };
  const update = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:8080/update/${id}`, student)
      .then(navigate("/dashboard"));
  };
  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div
        className="card shadow-lg p-5 border-0 bg-light"
        style={{ width: "400px" }}
      >
        <h2 className="text-center text-primary mb-4 fw-bold">
          Update Student
        </h2>

        <form onSubmit={update}>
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

          <button type="submit" className="btn btn-primary w-50 me-5">
            Update
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className=" btn btn-secondary px-4"
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default Update;
