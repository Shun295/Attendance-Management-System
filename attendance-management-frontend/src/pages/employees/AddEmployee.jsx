import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createEmployee, getDepartments } from "../../services/employeeService";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

function AddEmployee() {

    const navigate = useNavigate();

    const [departments, setDepartments] = useState([]);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {

        try {

            const response = await getDepartments();

            setDepartments(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const onSubmit = async (data) => {

        try {

            await createEmployee(data);

            toast.success("Employee Added Successfully");

            setTimeout(() => {

                navigate("/employees");

            }, 1000);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to add employee"
            );

        }

    };

    return (

        <MainLayout>

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h4>Add Employee</h4>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit(onSubmit)}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label>Employee Code</label>

                                        <input
                                            className="form-control"
                                            {...register("employeeCode", {
                                                required: "Employee Code is required"
                                            })}
                                        />

                                        <small className="text-danger">
                                            {errors.employeeCode?.message}
                                        </small>

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Name</label>

                                        <input
                                            className="form-control"
                                            {...register("name", {
                                                required: "Name is required"
                                            })}
                                        />

                                        <small className="text-danger">
                                            {errors.name?.message}
                                        </small>

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Email</label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            {...register("email", {
                                                required: "Email is required"
                                            })}
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Mobile</label>

                                        <input
                                            className="form-control"
                                            {...register("mobile", {
                                                required: "Mobile is required"
                                            })}
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Designation</label>

                                        <input
                                            className="form-control"
                                            {...register("designation", {
                                                required: "Designation is required"
                                            })}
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

                                            <option value="">
                                                Select Department
                                            </option>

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

                                <button className="btn btn-primary">

                                    Save Employee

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

export default AddEmployee;