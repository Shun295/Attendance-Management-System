import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBuilding,
  FaUsers,
  FaClipboardCheck,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      className="bg-dark text-white p-3 d-flex flex-column"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="text-center mb-4">HRMS</h3>

      <div className="d-flex flex-column gap-3">
        <NavLink to="/dashboard" className="nav-link text-white">
          <FaTachometerAlt className="me-2" />
          Dashboard
        </NavLink>

        <NavLink to="/departments" className="nav-link text-white">
          <FaBuilding className="me-2" />
          Departments
        </NavLink>

        <NavLink to="/employees" className="nav-link text-white">
          <FaUsers className="me-2" />
          Employees
        </NavLink>

        <NavLink to="/attendance" className="nav-link text-white">
          <FaClipboardCheck className="me-2" />
          Attendance
        </NavLink>
      </div>

      <div className="mt-auto">
        <hr />
        <button
          className="btn btn-danger w-100"
          onClick={logout}
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;