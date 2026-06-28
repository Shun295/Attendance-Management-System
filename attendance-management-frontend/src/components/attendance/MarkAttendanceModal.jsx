import { useEffect, useState } from "react";

import { markAttendance } from "../../services/attendanceService";
import { getEmployees } from "../../services/employeeService";
import { toast } from "react-toastify";

function MarkAttendanceModal({
  show,
  handleClose,
  refreshAttendance,
}) {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    employeeId: "",
    attendanceDate: new Date().toISOString().split("T")[0],
    attendanceStatus: "PRESENT",
    checkInTime: "",
    checkOutTime: "",
  });

  useEffect(() => {
    if (show) {
      loadEmployees();
    }
  }, [show]);

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await markAttendance(formData);

      toast.success("Attendance Marked Successfully");

      refreshAttendance();

      handleClose();

      setFormData({
        employeeId: "",
        attendanceDate: new Date().toISOString().split("T")[0],
        attendanceStatus: "PRESENT",
        checkInTime: "",
        checkOutTime: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to mark attendance"
      );
    }
  };

  return (
  <>
    {show && (
      <div
        className="modal d-block"
        tabIndex="-1"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Mark Attendance
              </h5>

              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
              ></button>
            </div>

            <div className="modal-body">

              <div className="mb-3">
                <label>Employee</label>

                <select
                  className="form-select"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                >
                  <option value="">
                    Select Employee
                  </option>

                  {employees.map((employee) => (

                    <option
                      key={employee.id}
                      value={employee.id}
                    >
                      {employee.employeeCode} - {employee.name}
                    </option>

                  ))}
                </select>
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">

                  <label>Date</label>

                  <input
                    type="date"
                    className="form-control"
                    value={formData.attendanceDate}
                    readOnly
                  />

                </div>

                <div className="col-md-6 mb-3">

                  <label>Status</label>

                  <select
                    className="form-select"
                    name="attendanceStatus"
                    value={formData.attendanceStatus}
                    onChange={handleChange}
                  >
                    <option value="PRESENT">
                      Present
                    </option>

                    <option value="ABSENT">
                      Absent
                    </option>

                    <option value="HALF_DAY">
                      Half Day
                    </option>

                  </select>

                </div>

              </div>

              <div className="row">

                <div className="col-md-6">

                  <label>Check In</label>

                  <input
                    type="time"
                    className="form-control"
                    name="checkInTime"
                    value={formData.checkInTime}
                    onChange={handleChange}
                  />

                </div>

                <div className="col-md-6">

                  <label>Check Out</label>

                  <input
                    type="time"
                    className="form-control"
                    name="checkOutTime"
                    value={formData.checkOutTime}
                    onChange={handleChange}
                  />

                </div>

              </div>

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                onClick={handleSubmit}
              >
                Save
              </button>

            </div>

          </div>
        </div>
      </div>
    )}
  </>
);
}

export default MarkAttendanceModal;