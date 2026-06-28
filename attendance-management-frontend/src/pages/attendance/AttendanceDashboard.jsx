import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import MarkAttendanceModal from "../../components/attendance/MarkAttendanceModal";
import EmployeeHistoryModal from "../../components/attendance/EmployeeHistoryModal";
import EditAttendanceModal from "../../components/attendance/EditAttendanceModal";
import {
    getAttendanceDashboard,
    exportAttendance
} from "../../services/attendanceService";

import AttendanceSummaryCards from "../../components/attendance/AttendanceSummaryCards";
import AttendanceFilters from "../../components/attendance/AttendanceFilters";
import AttendanceTable from "../../components/attendance/AttendanceTable";

function AttendanceDashboard() {

    const [showMarkModal, setShowMarkModal] = useState(false);

const [showHistoryModal, setShowHistoryModal] = useState(false);

const [showEditModal, setShowEditModal] = useState(false);

const [selectedEmployee, setSelectedEmployee] = useState(null);

const [selectedAttendance, setSelectedAttendance] = useState(null);
    const [dashboard, setDashboard] = useState(null);

    const [page, setPage] = useState(1);

    const [filters, setFilters] = useState({

        search: "",

        departmentId: "",

        status: "",

        date: ""

    });

    useEffect(() => {

        loadDashboard();

    }, [page, filters]);

    const loadDashboard = async () => {

        try {

            const response =
                await getAttendanceDashboard(

                    page,

                    10,

                    filters.search,

                    filters.departmentId,

                    filters.status,

                    filters.date

                );

            setDashboard(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleExport = async () => {

        try {

            const response =
                await exportAttendance();

            const url =
                window.URL.createObjectURL(

                    new Blob([response.data])

                );

            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                "attendance-report.csv";

            link.click();

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!dashboard)

        return (
            <MainLayout>

                <h4>

                    Loading Attendance...

                </h4>

            </MainLayout>
        );

    return (

        <MainLayout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>

                    Attendance Management

                </h2>

                <button
                    className="btn btn-success"
                    onClick={handleExport}
                >

                    Export CSV

                </button>

            </div>

            <AttendanceSummaryCards

                summary={dashboard.summary}

            />

            <AttendanceFilters
    filters={filters}
    setFilters={setFilters}
    onMarkAttendance={() => setShowMarkModal(true)}
/>

            <AttendanceTable
    attendance={dashboard.attendance}
    pagination={dashboard.pagination}
    page={page}
    setPage={setPage}
    onHistory={(employeeId) => {
        setSelectedEmployee(employeeId);
        setShowHistoryModal(true);
    }}
    onEdit={(attendance) => {
        setSelectedAttendance(attendance);
        setShowEditModal(true);
    }}
/>

<MarkAttendanceModal
    show={showMarkModal}
    handleClose={() => setShowMarkModal(false)}
    refreshAttendance={loadDashboard}
/>

<EmployeeHistoryModal
    show={showHistoryModal}
    handleClose={() => setShowHistoryModal(false)}
    employeeId={selectedEmployee}
/>

<EditAttendanceModal
    show={showEditModal}
    handleClose={() => setShowEditModal(false)}
    attendance={selectedAttendance}
    refreshAttendance={loadDashboard}
/>
        </MainLayout>

    );

}

export default AttendanceDashboard;