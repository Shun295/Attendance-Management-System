import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import MainLayout from "../../layouts/MainLayout";

import {
  markAttendance,
  getEmployees,
} from "../../services/attendanceService";

function MarkAttendance() {

  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {

    try {

      const response = await getEmployees();

      setEmployees(response.data.employees);

    } catch (error) {

      console.log(error);

    }

  };

  const onSubmit = async (data) => {

    try {

      await markAttendance(data);

      toast.success("Attendance Marked Successfully");

      setTimeout(() => {

        navigate("/attendance");

      }, 1000);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to mark attendance"
      );

    }

  };

  return (

    <MainLayout>

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">

              <h4>Mark Attendance</h4>

            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit(onSubmit)}>

                <div className="mb-3">

                  <label>Employee</label>

                  <select
                    className="form-select"
                    {...register("employeeId", {
                      required: true,
                    })}
                  >

                    <option value="">Select Employee</option>

                    {employees.map((employee) => (

                      <option
                        key={employee.id}
                        value={employee.id}
                      >
                        {employee.name}
                      </option>

                    ))}

                  </select>

                </div>

                <div className="mb-3">

                  <label>Date</label>

                  <input
                    type="date"
                    className="form-control"
                    {...register("attendanceDate")}
                  />

                </div>

                <div className="mb-3">

                  <label>Check In</label>

                  <input
                    type="time"
                    className="form-control"
                    {...register("checkInTime")}
                  />

                </div>

                <div className="mb-3">

                  <label>Check Out</label>

                  <input
                    type="time"
                    className="form-control"
                    {...register("checkOutTime")}
                  />

                </div>

                <div className="mb-3">

                  <label>Status</label>

                  <select
                    className="form-select"
                    {...register("attendanceStatus")}
                  >

                    <option value="PRESENT">PRESENT</option>

                    <option value="ABSENT">ABSENT</option>

                    <option value="HALF_DAY">HALF_DAY</option>

                  </select>

                </div>

                <button className="btn btn-primary">

                  Mark Attendance

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

      <ToastContainer />

    </MainLayout>

  );

}

export default MarkAttendance;