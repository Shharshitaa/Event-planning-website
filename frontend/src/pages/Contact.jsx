import { Link } from "react-router-dom";

function Contact() {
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

      {/* CONTACT SECTION */}

      <section className="contact-section">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you! Feel free to reach out to us.
        </p>

        <div className="contact-card">

          <h3>Email</h3>
          <p>eventora@gmail.com</p>

          <h3>Phone</h3>
          <p>+91 98765 43210</p>

          <h3>Location</h3>
          <p>Guwahati, Assam, India</p>

          <h3>Working Hours</h3>
          <p>Monday - Saturday (9 AM - 6 PM)</p>

        </div>

      </section>

      {/* FOOTER */}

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

            <p>
              <Link to="/">Home</Link>
            </p>

            <p>
              <Link to="/vendors">Vendors</Link>
            </p>

            <p>
              <Link to="/aiplanner">AI Budget Planner</Link>
            </p>

            <p>
              <Link to="/contact">Contact</Link>
            </p>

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

export default Contact;