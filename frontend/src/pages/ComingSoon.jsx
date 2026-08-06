import { Link } from "react-router-dom";

function ComingSoon({ title }) {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Eventora</div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/vendors">Vendors</Link></li>
          <li><Link to="/aiplanner">AI Budget Planner</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <section className="contact-section">

        <h1>{title}</h1>

        <div className="contact-card">

          <h2>🚧 Coming Soon</h2>

          <p style={{ marginTop: "20px" }}>
            This service is currently under development.
          </p>

          <p style={{ marginTop: "10px" }}>
            It will be available in a future update of Eventora.
          </p>

          <br />

          <Link to="/vendors">
            <button className="login-btn">
              Back to Vendors
            </button>
          </Link>

        </div>

      </section>
    </>
  );
}

export default ComingSoon;