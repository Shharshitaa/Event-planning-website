import { Link } from "react-router-dom";

import royalPalace from "../assets/image/royalpalace.png";
import grandOrchid from "../assets/image/grandorchid.png";
import moonlight from "../assets/image/moonlight.png";

function WeddingVenues() {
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

      {/* HEADING */}

      <section className="vendor-heading">

        <h1>Wedding Venues</h1>

        <p>
          Explore our handpicked wedding venues for your dream celebration.
        </p>

      </section>

      {/* VENUES */}

      <section className="vendors">

        <div className="vendor-container">

          {/* Royal Palace */}

          <div className="vendor-card">

            <img src={royalPalace} alt="Royal Palace" />

            <div className="vendor-info">

              <h3>Royal Palace</h3>

              <p>⭐ 4.9 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">₹50,000 onwards</p>

              <Link to="/booking?venue=Royal%20Palace">
                <button id="royalBtn">
                  Book Now
                </button>
              </Link>

            </div>

          </div>

          {/* Grand Orchid */}

          <div className="vendor-card">

            <img src={grandOrchid} alt="Grand Orchid" />

            <div className="vendor-info">

              <h3>The Grand Orchid</h3>

              <p>⭐ 4.8 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">₹65,000 onwards</p>

              <button>Book Now</button>

            </div>

          </div>

          {/* Moonlight */}

          <div className="vendor-card">

            <img src={moonlight} alt="Moonlight Banquets" />

            <div className="vendor-info">

              <h3>Moonlight Banquets</h3>

              <p>⭐ 4.9 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">₹75,000 onwards</p>

              <button>Book Now</button>

            </div>

          </div>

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

export default WeddingVenues;