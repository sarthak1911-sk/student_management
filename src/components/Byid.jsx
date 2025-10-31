import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
function Byid() {
  const [stu, setStu] = useState();
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`http://localhost:8080/show/${id}`)
      .then((response) => setStu(response.data));
  }, [id]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container my-5">
        <h2 className="text-center mb-4">Student Details</h2>

        {stu ? (
          <table className="table table-bordered table-striped text-center w-75 mx-auto">
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Roll No</th>
                <th scope="col">Name</th>
                <th scope="col">STD</th>
                <th scope="col">Location</th>
                <th scope="col">Username</th>
                <th scope="col">Password</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{stu.id}</td>
                <td>{stu.roll}</td>
                <td>{stu.name}</td>
                <td>{stu.std}</td>
                <td>{stu.loc}</td>
                <td>{stu.username}</td>
                <td>{stu.password}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <h4 className="text-center text-muted">No student found...</h4>
        )}
      </div>
      <div className="text-center mt-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="btn btn-secondary px-4"
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default Byid;
