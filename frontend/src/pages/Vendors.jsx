import { Link } from "react-router-dom";

function Vendors() {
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


      {/* VENDOR PAGE HEADING */}

      <section className="vendor-heading">

        <h1>Explore Our Vendors</h1>

        <p>
          Find the perfect vendors for every part of your celebration.
        </p>

      </section>


      {/* EXPLORE VENDORS BY CATEGORY */}

      <section className="vendor-categories">

        {/* Wedding Venues */}

        <div className="category-card">

          <h3>🏛️ Wedding Venues</h3>

          <p>
            Discover elegant wedding venues and banquet halls for your special day.
          </p>

          <Link to="/weddingvenues">
            <button>Explore Vendors</button>
          </Link>

        </div>


        {/* Photography */}

        <div className="category-card">

          <h3>📸 Photography Services</h3>

          <p>
            Capture your precious moments with professional photographers.
          </p>

          <button>Explore Vendors</button>

        </div>


        {/* Decoration */}

        <div className="category-card">

          <h3>🌸 Decoration Services</h3>

          <p>
            Transform your venue with beautiful and creative decorations.
          </p>

          <button>Explore Vendors</button>

        </div>


        {/* Catering */}

        <div className="category-card">

          <h3>🍽️ Catering Services</h3>

          <p>
            Enjoy delicious cuisines and customized menus for your event.
          </p>

          <button>Explore Vendors</button>

        </div>


        {/* Makeup */}

        <div className="category-card">

          <h3>💄 Makeup Artists</h3>

          <p>
            Get your perfect bridal or party look from professional makeup artists.
          </p>

          <button>Explore Vendors</button>

        </div>


        {/* Music */}

        <div className="category-card">

          <h3>🎵 Music & DJ Services</h3>

          <p>
            Make your event lively and entertaining with music and DJ performances.
          </p>

          <button>Explore Vendors</button>

        </div>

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

export default Vendors;