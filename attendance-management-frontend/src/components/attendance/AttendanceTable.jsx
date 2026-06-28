import {
    FaHistory,
    FaEdit
} from "react-icons/fa";

function AttendanceTable({

    attendance,

    pagination,

    page,

    setPage,

    onHistory,

    onEdit

}) {



    return (

        <div className="card shadow">

            <div className="card-body">

                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead className="table-dark">

                            <tr>

                                <th>Employee</th>

                                <th>Department</th>

                                <th>Date</th>

                                <th>Status</th>

                                <th>Check In</th>

                                <th>Check Out</th>


                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                attendance.length > 0 ?

                                    attendance.map((record) => (

                                        <tr key={record.id}>

                                            <td>

                                                <strong>

                                                    {record.Employee?.name}

                                                </strong>

                                            </td>

                                            <td>

                                                {

                                                    record.Employee?.Department?.departmentName

                                                }

                                            </td>

                                            <td>

                                                {record.attendanceDate}

                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        record.attendanceStatus === "PRESENT"

                                                            ? "badge bg-success"

                                                            : record.attendanceStatus === "ABSENT"

                                                                ? "badge bg-danger"

                                                                : "badge bg-warning text-dark"
                                                    }
                                                >

                                                    {

                                                        record.attendanceStatus

                                                    }

                                                </span>

                                            </td>

                                            <td>

                                                {

                                                    record.checkInTime || "-"

                                                }

                                            </td>

                                            <td>

                                                {

                                                    record.checkOutTime || "-"

                                                }

                                            </td>



                                            <td>

                                                <button
                                                    className="btn btn-info btn-sm me-2"
                                                    onClick={() => onHistory(record.Employee.id)}
                                                >
                                                    <FaHistory className="me-1" />
                                                    History
                                                </button>

                                                <button
                                                    className="btn btn-warning btn-sm"
                                                    onClick={() => onEdit(record)}
                                                >
                                                    <FaEdit className="me-1" />
                                                    Edit
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    (

                                        <tr>

                                            <td
                                                colSpan="8"
                                                className="text-center"
                                            >

                                                No Attendance Found

                                            </td>

                                        </tr>

                                    )

                            }

                        </tbody>

                    </table>

                </div>

                <div className="d-flex justify-content-between mt-3">

                    <button
                        className="btn btn-secondary"
                        disabled={page === 1}
                        onClick={() =>

                            setPage(page - 1)

                        }
                    >

                        Previous

                    </button>

                    <h6>

                        Page {pagination.currentPage} of {pagination.totalPages}

                    </h6>

                    <button
                        className="btn btn-secondary"
                        disabled={
                            page >= pagination.totalPages
                        }
                        onClick={() =>

                            setPage(page + 1)

                        }
                    >

                        Next

                    </button>

                </div>

            </div>

        </div>

    );

}

export default AttendanceTable;