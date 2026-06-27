import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { Link } from "react-router-dom";
import {
  getEmployees,
  deleteEmployee,
} from "../../services/employeeService";
import { ToastContainer, toast } from "react-toastify";

import { getDepartments } from "../../services/departmentService";
function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [status, setStatus] = useState("");
const [departmentId, setDepartmentId] = useState("");
const [departments, setDepartments] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, [page, search, status, departmentId]);

  useEffect(() => {
    loadDepartments();
}, []);
  const loadEmployees = async () => {
    try {
    const response = await getEmployees(
    page,
    10,
    search,
    status,
    departmentId
);

      setEmployees(response.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await deleteEmployee(id);

      toast.success("Employee Deleted Successfully");

      loadEmployees();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Delete Failed"
      );
    }
  };

  const loadDepartments = async () => {

    try {

        const response = await getDepartments();

        setDepartments(response.data);

    } catch (error) {

        console.log(error);

    }

};
  return (
    <MainLayout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Employees</h2>

        <Link to="/add-employee" className="btn btn-primary">
          Add Employee
        </Link>
      </div>

      <div className="row mb-3">

    <div className="col-md-4">

        <input
            type="text"
            className="form-control"
            placeholder="Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />

    </div>

    <div className="col-md-3">

        <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
        >

            <option value="">All Status</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>

        </select>

    </div>

    <div className="col-md-3">

        <select
            className="form-select"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
        >

            <option value="">All Departments</option>

            {departments.map((department) => (

                <option
                    key={department.id}
                    value={department.id}
                >
                    {department.departmentName}
                </option>

            ))}

        </select>

    </div>

</div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>

            <th>Code</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee.id}>

                <td>{employee.employeeCode}</td>

                <td>{employee.name}</td>

                <td>{employee.email}</td>

                <td>{employee.mobile}</td>

                <td>
                  {employee.Department?.departmentName}
                </td>

                <td>{employee.designation}</td>

                <td>

                  <span
                    className={
                      employee.status === "ACTIVE"
                        ? "badge bg-success"
                        : "badge bg-danger"
                    }
                  >
                    {employee.status}
                  </span>

                </td>

                <td>

                  <Link
  to={`/edit-employee/${employee.id}`}
  className="btn btn-warning btn-sm me-2"
>
  Edit
</Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      handleDelete(employee.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No Employees Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

      <div className="d-flex justify-content-between">

        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <h5>Page {page}</h5>

        <button
          className="btn btn-secondary"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

      <ToastContainer />

    </MainLayout>
  );
}

export default EmployeeList;