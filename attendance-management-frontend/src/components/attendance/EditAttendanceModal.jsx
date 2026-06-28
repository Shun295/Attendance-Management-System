import { useEffect, useState } from "react";

import axiosInstance from "../../api/axiosConfig";
import { toast } from "react-toastify";

function EditAttendanceModal({
    show,
    handleClose,
    attendance,
    refreshAttendance
}) {

    const [formData, setFormData] = useState({

        attendanceStatus: "PRESENT",

        checkInTime: "",

        checkOutTime: ""

    });

    useEffect(() => {

        if (attendance) {

            setFormData({

                attendanceStatus:
                    attendance.attendanceStatus,

                checkInTime:
                    attendance.checkInTime || "",

                checkOutTime:
                    attendance.checkOutTime || ""

            });

        }

    }, [attendance]);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleUpdate = async () => {

        try {

            await axiosInstance.put(

                `/attendance/${attendance.id}`,

                formData

            );

            toast.success(
                "Attendance Updated Successfully"
            );

            refreshAttendance();

            handleClose();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Unable to update attendance."

            );

        }

    };

    if (!attendance) return null;

   return (
  <>
    {show && attendance && (
      <div
        className="modal d-block"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">

              <h5 className="modal-title">

                Edit Attendance

              </h5>

              <button
                className="btn-close"
                onClick={handleClose}
              ></button>

            </div>

            <div className="modal-body">

              <div className="mb-3">

                <label>Employee</label>

                <input
                  className="form-control"
                  value={attendance.Employee?.name || ""}
                  readOnly
                />

              </div>

              <div className="mb-3">

                <label>Date</label>

                <input
                  className="form-control"
                  value={attendance.attendanceDate}
                  readOnly
                />

              </div>

              <div className="mb-3">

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

              <div className="mb-3">

                <label>Check In</label>

                <input
                  type="time"
                  className="form-control"
                  name="checkInTime"
                  value={formData.checkInTime}
                  onChange={handleChange}
                />

              </div>

              <div className="mb-3">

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

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                onClick={handleClose}
              >

                Cancel

              </button>

              <button
                className="btn btn-warning"
                onClick={handleUpdate}
              >

                Update Attendance

              </button>

            </div>

          </div>
        </div>
      </div>
    )}
  </>
);

}

export default EditAttendanceModal;