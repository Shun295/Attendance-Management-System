function Navbar() {

  const username = localStorage.getItem("username") || "Admin";

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">

      <div className="container-fluid">

        <span className="navbar-brand">

          Attendance Management System

        </span>

        <span className="text-white">

          Welcome, {username}

        </span>

      </div>

    </nav>

  );

}

export default Navbar;