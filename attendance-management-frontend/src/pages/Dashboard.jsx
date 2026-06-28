import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getDashboardData } from "../services/dashboardService";
import DashboardCard from "../components/DashboardCard";
import DepartmentChart from "../components/DepartmentChart";
function Dashboard() {

    const [dashboard, setDashboard] = useState({
        totalEmployees: 0,
        activeEmployees: 0,
        presentToday: 0,
        absentToday: 0
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboardData();

            setDashboard(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <MainLayout>

            <h2 className="mb-4">Dashboard</h2>

            <div className="row">

                <div className="row">

    <DashboardCard
        title="Total Employees"
        value={dashboard.totalEmployees}
        color="primary"
    />

    <DashboardCard
        title="Active Employees"
        value={dashboard.activeEmployees}
        color="success"
    />

    <DashboardCard
        title="Present Today"
        value={dashboard.presentToday}
        color="info"
    />

    <DashboardCard
        title="Absent Today"
        value={dashboard.absentToday}
        color="danger"
    />

</div>

<div className="card mt-4 shadow">

    <div className="card-header">

        <h4>Department Wise Employees</h4>

    </div>

    <div className="card-body">

        <DepartmentChart
  data={
    (dashboard.departmentWiseCount || []).map((item) => ({
      departmentName: item.Department?.departmentName,
      employeeCount: item.employeeCount,
    }))
  }
/>

    </div>

</div>
            </div>

        </MainLayout>

    );

}

export default Dashboard;