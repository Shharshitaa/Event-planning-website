import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVendors: 0,
    totalBookings: 0
  });

  useEffect(() => {

    fetch("https://eventora-backend-ux5s.onrender.com/adminStats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log(err));

  }, []);
  return (
    <>
      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">Eventora</div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <Link to="/login">
          <button className="login-btn">
            Logout
          </button>
        </Link>

      </nav>

      {/* Dashboard */}

      <section className="services">

        <h1>Admin Dashboard</h1>

        <p className="service-text">
          Manage users, vendors and bookings from one place.
        </p>

        <div className="service-container">

          <div className="service-card">
            <h2>👥</h2>
            <h3>Total Users</h3>
            <h2>{stats.totalUsers}</h2>
          </div>

          <div className="service-card">
            <h2>🏪</h2>
            <h3>Total Vendors</h3>
            <h2>{stats.totalVendors}</h2>
          </div>

          <div className="service-card">
            <h2>📅</h2>
            <h3>Total Bookings</h3>
            <h2>{stats.totalBookings}</h2>
          </div>

          <div className="service-card">
            <h2>⚙️</h2>
            <h3>Manage Vendors</h3>
            <p>Approve or remove vendors.</p>
          </div>

        </div>

      </section>

    </>
  );
}

export default Dashboard;