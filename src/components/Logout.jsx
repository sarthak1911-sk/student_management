import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <div className="card shadow-lg p-4 border-0 bg-light">
        <h2 className="text-danger mb-3">You have been logged out!</h2>
        <p className="text-secondary">
          Thank you for using the Student Management System.
        </p>
        <button
          className="btn btn-primary mt-3 px-4 py-2"
          onClick={() => navigate("/login")}
        >
          Login Again
        </button>
      </div>
    </div>
  );
}

export default Logout;
