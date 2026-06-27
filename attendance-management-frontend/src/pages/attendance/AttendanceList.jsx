import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import {
  getEmployees,
  markAttendance,
  getAttendance,
  exportAttendance,
} from "../../services/attendanceService";
function AttendanceList() {

    const [employees, setEmployees] = useState([]);
    const [attendanceData, setAttendanceData] = useState({});
    const [savedRows, setSavedRows] = useState({});
    const [search, setSearch] = useState("");

    useEffect(() => {

    loadEmployees();
    loadTodayAttendance();

}, []);

    const loadEmployees = async () => {

        try {

            const response = await getEmployees();

            setEmployees(response.data.employees);

        } catch (error) {

            console.log(error);

        }

    };

    const loadTodayAttendance = async () => {

    try {

        const response = await getAttendance();

        const records = response.data.attendance || [];

        const saved = {};

        records.forEach(record => {

            saved[record.employeeId] = true;

        });

        setSavedRows(saved);

    } catch (error) {

        console.log(error);

    }

};

    const handleChange = (employeeId, field, value) => {

        setAttendanceData((prev) => ({

            ...prev,

            [employeeId]: {

                ...prev[employeeId],

                [field]: value

            }

        }));

    };

    const handleSave = async (employeeId) => {

        try {

            const attendance = attendanceData[employeeId];

            if (!attendance) {

                alert("Please enter attendance details.");

                return;

            }

            await markAttendance({

                employeeId,

                attendanceDate: new Date()
                    .toISOString()
                    .split("T")[0],

                checkInTime: attendance.checkInTime,

                checkOutTime: attendance.checkOutTime,

                attendanceStatus: attendance.attendanceStatus

            });

            setSavedRows((prev) => ({
                ...prev,
                [employeeId]: true
            }));

            loadTodayAttendance();
            alert("Attendance Saved Successfully");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to save attendance."
            );

        }

    };

    const handleExport = async () => {

    try {

        const response = await exportAttendance();

        const url = window.URL.createObjectURL(
            new Blob([response.data])
        );

        const link = document.createElement("a");

        link.href = url;

        link.setAttribute(
            "download",
            "attendance-report.csv"
        );

        document.body.appendChild(link);

        link.click();

        link.remove();

    } catch (error) {

        console.log(error);

        alert("Unable to export attendance.");

    }

};

    const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Attendance Management</h2>

                <button
    className="btn btn-success"
    onClick={handleExport}
>

    Export CSV

</button>

            </div>

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        className="form-control"
                        placeholder="Search Employee..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Employee</th>

                        <th>Department</th>

                        <th>Status</th>

                        <th>Check In</th>

                        <th>Check Out</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredEmployees.map((employee) => (

                        <tr key={employee.id}>

                            <td>

                                {employee.name}

                            </td>

                            <td>

                                {employee.Department?.departmentName}

                            </td>

                            <td>

                                <select
                                    className="form-select"

                                    value={attendanceData[employee.id]?.attendanceStatus || "PRESENT"}

                                    onChange={(e) =>

                                        handleChange(
                                            employee.id,
                                            "attendanceStatus",
                                            e.target.value
                                        )

                                    }

                                >

                                    <option value="PRESENT">Present</option>

                                    <option value="ABSENT">Absent</option>

                                    <option value="HALF_DAY">Half Day</option>

                                </select>

                            </td>

                            <td>

                                <input

                                    type="time"

                                    className="form-control"

                                    value={attendanceData[employee.id]?.checkInTime || ""}

                                    onChange={(e) =>

                                        handleChange(
                                            employee.id,
                                            "checkInTime",
                                            e.target.value
                                        )

                                    }

                                />

                            </td>

                            <td>

                                <input

                                    type="time"

                                    className="form-control"

                                    value={attendanceData[employee.id]?.checkOutTime || ""}

                                    onChange={(e) =>

                                        handleChange(
                                            employee.id,
                                            "checkOutTime",
                                            e.target.value
                                        )

                                    }

                                />

                            </td>

                            <td>

                                <button
                                    className={
                                        savedRows[employee.id]
                                            ? "btn btn-success btn-sm"
                                            : "btn btn-primary btn-sm"
                                    }
                                    disabled={savedRows[employee.id]}
                                    onClick={() => handleSave(employee.id)}
                                >

                                    {savedRows[employee.id]
                                        ? "Saved"
                                        : "Save"}

                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </MainLayout>

    );

}

export default AttendanceList;