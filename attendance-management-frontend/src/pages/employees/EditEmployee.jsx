import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import MainLayout from "../../layouts/MainLayout";

import {
  getEmployeeById,
  updateEmployee,
  getDepartments,
} from "../../services/employeeService";

function EditEmployee() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {

    loadDepartments();
    loadEmployee();

  }, []);

  const loadDepartments = async () => {

    const response = await getDepartments();

    setDepartments(response.data);

  };

  const loadEmployee = async () => {

    try {

      const response = await getEmployeeById(id);

      reset(response.data);

    } catch (error) {

      toast.error("Unable to load employee");

    }

  };

  const onSubmit = async (data) => {

    try {

      await updateEmployee(id, data);

      toast.success("Employee Updated Successfully");

      setTimeout(() => {

        navigate("/employees");

      }, 1000);

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Update Failed"
      );

    }

  };

  return (

    <MainLayout>

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow">

            <div className="card-header bg-warning">

              <h4>Edit Employee</h4>

            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit(onSubmit)}>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label>Employee Code</label>

                    <input
                      className="form-control"
                      {...register("employeeCode")}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Name</label>

                    <input
                      className="form-control"
                      {...register("name")}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Email</label>

                    <input
                      className="form-control"
                      {...register("email")}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Mobile</label>

                    <input
                      className="form-control"
                      {...register("mobile")}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Designation</label>

                    <input
                      className="form-control"
                      {...register("designation")}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Status</label>

                    <select
                      className="form-select"
                      {...register("status")}
                    >

                      <option value="ACTIVE">ACTIVE</option>

                      <option value="INACTIVE">INACTIVE</option>

                    </select>

                  </div>

                  <div className="col-md-12 mb-3">

                    <label>Department</label>

                    <select
                      className="form-select"
                      {...register("departmentId")}
                    >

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

                <button className="btn btn-warning">

                  Update Employee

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

export default EditEmployee;