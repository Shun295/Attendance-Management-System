import { useEffect, useState } from "react";

import { getEmployeeAttendanceHistory } from "../../services/attendanceService";

function EmployeeHistoryModal({
  show,
  handleClose,
  employeeId,
}) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (show && employeeId) {
      loadHistory();
    }
  }, [show, employeeId]);

  const loadHistory = async () => {
    try {
      const response =
        await getEmployeeAttendanceHistory(employeeId);

      setHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

 return (
  <>
    {show && (
      <div
        className="modal d-block"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Employee Attendance History
              </h5>

              <button
                className="btn-close"
                onClick={handleClose}
              ></button>
            </div>

            <div className="modal-body">

              <table className="table table-bordered table-hover">

                <thead className="table-dark">

                  <tr>

                    <th>Date</th>

                    <th>Status</th>

                    <th>Check In</th>

                    <th>Check Out</th>

                  </tr>

                </thead>

                <tbody>

                  {

                    history.length > 0 ?

                    history.map((attendance) => (

                      <tr key={attendance.id}>

                        <td>{attendance.attendanceDate}</td>

                        <td>

                          <span
                            className={
                              attendance.attendanceStatus === "PRESENT"
                                ? "badge bg-success"
                                : attendance.attendanceStatus === "ABSENT"
                                ? "badge bg-danger"
                                : "badge bg-warning text-dark"
                            }
                          >

                            {attendance.attendanceStatus}

                          </span>

                        </td>

                        <td>

                          {attendance.checkInTime || "-"}

                        </td>

                        <td>

                          {attendance.checkOutTime || "-"}

                        </td>

                      </tr>

                    ))

                    :

                    <tr>

                      <td
                        colSpan="4"
                        className="text-center"
                      >

                        No Attendance History

                      </td>

                    </tr>

                  }

                </tbody>

              </table>

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                onClick={handleClose}
              >

                Close

              </button>

            </div>

          </div>
        </div>
      </div>
    )}
  </>
);
}

export default EmployeeHistoryModal;