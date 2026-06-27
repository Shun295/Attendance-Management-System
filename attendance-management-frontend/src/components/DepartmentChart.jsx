import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function DepartmentChart({ data }) {

  return (

    <ResponsiveContainer width="100%" height={300}>

      <BarChart data={data}>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="departmentName" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="employeeCount"
          fill="#0d6efd"
        />

      </BarChart>

    </ResponsiveContainer>

  );

}

export default DepartmentChart;