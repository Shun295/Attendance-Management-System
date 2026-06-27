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
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h3 className="text-center mb-4">

        HRMS

      </h3>

      <NavLink
        to="/dashboard"
        className="nav-link text-white mb-2"
      >
        <FaTachometerAlt className="me-2" />
        Dashboard
      </NavLink>

      <NavLink
        to="/departments"
        className="nav-link text-white mb-2"
      >
        <FaBuilding className="me-2" />
        Departments
      </NavLink>

      <NavLink
        to="/employees"
        className="nav-link text-white mb-2"
      >
        <FaUsers className="me-2" />
        Employees
      </NavLink>

      <NavLink
        to="/attendance"
        className="nav-link text-white mb-2"
      >
        <FaClipboardCheck className="me-2" />
        Attendance
      </NavLink>

      <hr />

      <button
        className="btn btn-danger w-100"
        onClick={logout}
      >
        <FaSignOutAlt className="me-2" />
        Logout
      </button>

    </div>

  );

}

export default Sidebar;