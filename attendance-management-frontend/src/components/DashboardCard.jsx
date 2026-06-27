
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-md-3 mb-3">
      <div className={`card border-${color} shadow`}>
        <div className="card-body text-center">
          <h6>{title}</h6>
          <h2 className={`text-${color}`}>{value}</h2>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;