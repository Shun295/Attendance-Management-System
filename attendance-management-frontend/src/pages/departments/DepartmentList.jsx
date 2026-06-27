import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";

import { Link } from "react-router-dom";
import {
    getDepartments,
    deleteDepartment
} from "../../services/departmentService";

function DepartmentList() {

    const [departments, setDepartments] = useState([]);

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

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );

        if (!confirmDelete) return;

        try {

            await deleteDepartment(id);

            alert("Department deleted successfully.");

            loadDepartments();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to delete department."
            );

        }

    };
    return (
        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Departments</h2>

                <Link
                    to="/add-department"
                    className="btn btn-primary"
                >
                    Add Department
                </Link>

            </div>

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Department Name</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {departments.map((department) => (

                        <tr key={department.id}>

                            <td>{department.id}</td>

                            <td>{department.departmentName}</td>

                            <td>

                                <button className="btn btn-warning btn-sm me-2">
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(department.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </MainLayout>
    );
}

export default DepartmentList;