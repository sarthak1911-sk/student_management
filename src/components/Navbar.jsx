import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [id, setId] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (id.trim() !== "") {
      navigate(`/Byid/${id}`);
    } else {
      alert("Please enter a student ID!");
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="/dashboard">
            Student Management System
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <form
              className="d-flex mx-auto"
              style={{ width: "450px" }}
              onSubmit={handleSearch}
            >
              <input
                className="form-control me-2 flex-grow-1"
                type="search"
                placeholder="Search the student by their ID"
                aria-label="Search"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>

            <button
              onClick={() => navigate("/logout")}
              className="btn btn-danger ms-auto px-4"
              style={{ fontWeight: "bold" }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
