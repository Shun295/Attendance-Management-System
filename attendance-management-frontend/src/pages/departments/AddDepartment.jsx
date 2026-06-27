import { useForm } from "react-hook-form";
import { createDepartment } from "../../services/departmentService";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

function AddDepartment() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            await createDepartment(data);

            toast.success("Department Added Successfully");

            setTimeout(() => {

                navigate("/departments");

            }, 1000);

        }
        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to add department"
            );

        }

    };

    return (

        <MainLayout>

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h4>Add Department</h4>

                        </div>

                        <div className="card-body">

                            <form
                                onSubmit={handleSubmit(onSubmit)}
                            >

                                <div className="mb-3">

                                    <label>Department Name</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        {...register(
                                            "departmentName",
                                            {
                                                required:
                                                    "Department Name is required"
                                            }
                                        )}
                                    />

                                    <small className="text-danger">

                                        {errors.departmentName?.message}

                                    </small>

                                </div>

                                <button
                                    className="btn btn-primary"
                                >
                                    Save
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

export default AddDepartment;