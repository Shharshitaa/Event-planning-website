import { Link } from "react-router-dom";

function AIPlanner() {
  return (
    <>
      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          Eventora
        </div>

        <ul className="nav-links">

          <li><Link to="/">Home</Link></li>

          <li><Link to="/aiplanner">AI Planner</Link></li>

          <li><Link to="/vendors">Vendors</Link></li>

          <li><Link to="/contact">Contact</Link></li>

        </ul>

        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

      </nav>

      {/* AI Planner */}

      <section className="planner-heading">

        <section className="planner-container">

          <div className="planner-card">

            <h2>Plan Your Event Budget</h2>

            <label>Event Type</label>

            <select id="eventType">

              <option>Wedding</option>
              <option>Birthday</option>
              <option>Anniversary</option>

            </select>

            <label>Budget Preference</label>

            <select id="budgetType">

              <option>Low</option>
              <option>Medium</option>
              <option>Premium</option>

            </select>

            <button id="generateBtn">
              Generate Budget Plan
            </button>

            <div id="result"></div>

          </div>

        </section>

      </section>

      {/* Footer */}

      <footer>

        <div className="footer-container">

          <div className="footer-box">

            <h2>Eventora</h2>

            <p>
              Making every celebration memorable and stress-free.
            </p>

          </div>

          <div className="footer-box">

            <h3>Quick Links</h3>

            <p>Home</p>
            <p>Services</p>
            <p>Vendors</p>

          </div>

          <div className="footer-box">

            <h3>Contact Us</h3>

            <p>eventora@gmail.com</p>

            <p>Guwahati, Assam</p>

          </div>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Eventora. All Rights Reserved.
        </p>

      </footer>

    </>
  );
}

export default AIPlanner;