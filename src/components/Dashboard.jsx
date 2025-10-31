import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [stu, setStu] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:8080/getAll")
      .then((response) => setStu(response.data));
  }, []);

  const del = (id) => {
    axios
      .delete(`http://localhost:8080/delete/${id}`)
      .then(() => {
        setStu(stu.filter((s) => s.id !== id));
      })
      .catch(() => {
        alert("Error while deleting student!");
      });
  };
  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <div className="container my-5">
          <h2 className="text-center mb-4">Student Records</h2>

          <table className="table table-bordered table-striped text-center">
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Roll No</th>
                <th scope="col">Name</th>
                <th scope="col">STD</th>
                <th scope="col">Location</th>
                <th colSpan={2} scope="col">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {stu.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No student records found
                    <hr />
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate("/register")}
                    >
                      Add Student
                    </button>
                  </td>
                </tr>
              ) : (
                stu.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.roll}</td>
                    <td>{s.name}</td>
                    <td>{s.std}</td>
                    <td>{s.loc}</td>
                    <td>
                      <button
                        onClick={() => navigate(`/update/${s.id}`)}
                        className="btn btn-primary me-2"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => del(s.id)}
                        className="btn btn-danger me-2"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default Dashboard;
