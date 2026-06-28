import { useEffect, useState } from "react";
import { getDepartments } from "../../services/departmentService";

function AttendanceFilters({
    filters,
    setFilters,
    onMarkAttendance
}) {
    const [departments, setDepartments] = useState([]);

    useEffect(() => {

        loadDepartments();

    }, []);

    const loadDepartments = async () => {

        try {

            const response =
                await getDepartments();

            setDepartments(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="card shadow mb-4">

            <div className="card-body">

                <div className="row align-items-end">

                    <div className="col-md-3">

                        <label className="form-label">

                            Search Employee

                        </label>

                        <input
                            className="form-control"
                            placeholder="Employee Name..."
                            value={filters.search}
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    search:
                                        e.target.value
                                })
                            }
                        />

                    </div>

                    <div className="col-md-2">

                        <label className="form-label">

                            Department

                        </label>

                        <select
                            className="form-select"
                            value={
                                filters.departmentId
                            }
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    departmentId:
                                        e.target.value
                                })
                            }
                        >

                            <option value="">

                                All

                            </option>

                            {

                                departments.map(
                                    department => (

                                        <option
                                            key={
                                                department.id
                                            }
                                            value={
                                                department.id
                                            }
                                        >

                                            {
                                                department.departmentName
                                            }

                                        </option>

                                    )
                                )

                            }

                        </select>

                    </div>

                    <div className="col-md-2">

                        <label className="form-label">

                            Status

                        </label>

                        <select
                            className="form-select"
                            value={
                                filters.status
                            }
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    status:
                                        e.target.value
                                })
                            }
                        >

                            <option value="">

                                All

                            </option>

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

                    <div className="col-md-2">

                        <label className="form-label">

                            Date

                        </label>

                        <input
                            type="date"
                            className="form-control"
                            value={filters.date}
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    date:
                                        e.target.value
                                })
                            }
                        />

                    </div>

                    <div className="col-md-3 d-flex justify-content-end">

                        <button
    className="btn btn-primary mt-4"
    onClick={onMarkAttendance}
>
    + Mark Attendance
</button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AttendanceFilters;