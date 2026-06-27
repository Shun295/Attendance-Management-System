import { useForm } from "react-hook-form";
import { login } from "../services/authService";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

function Login() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const response = await login(data);

            localStorage.setItem("token", response.data.token);

            localStorage.setItem("username", data.username);

            toast.success("Login Successful");

            setTimeout(() => {

                navigate("/dashboard");

            }, 1000);

        }
        catch (error) {

            toast.error(
                error.response?.data?.message || "Login Failed"
            );

        }
        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
        navigate("/dashboard");
    }

}, []);
    return (

        <div className="container">

            <div className="row justify-content-center mt-5">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white text-center">

                            <h3>Attendance Management System</h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit(onSubmit)}>

                                <div className="mb-3">

                                    <label>Username</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        {...register("username", {
                                            required: "Username is required"
                                        })}
                                    />

                                    <small className="text-danger">
                                        {errors.username?.message}
                                    </small>

                                </div>

                                <div className="mb-3">

                                    <label>Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        {...register("password", {
                                            required: "Password is required"
                                        })}
                                    />

                                    <small className="text-danger">
                                        {errors.password?.message}
                                    </small>

                                </div>

                                <button
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {
                                        loading
                                            ? "Logging in..."
                                            : "Login"
                                    }
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

            <ToastContainer />

        </div>

    );

}

export default Login;