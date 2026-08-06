import { Link } from "react-router-dom";
import heroImage from "../assets/image/heroimage.png";
import royalPalace from "../assets/image/royalpalace.png";
import dreamClicks from "../assets/image/dreamclicks.png";
import elegantDecor from "../assets/image/elegantdecor.png";

function Home() {
  return (
    <>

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

      <section className="hero">

        <div className="hero-text">

          <h1>Crafting Unforgettable Celebrations</h1>

          <p>
            From dreamy weddings to memorable celebrations,
            Eventora helps you discover the best venues,
            decorators, photographers, caterers and more—
            all in one place.
          </p>

          <div className="hero-buttons">

            <Link to="/vendors">
              <button className="explore-btn">
                Explore Vendors
              </button>
            </Link>

            <Link to="/aiplanner">
              <button className="contact-btn">
                Try AI Budget Planner
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img src={heroImage} alt="Wedding" />

        </div>

      </section>

      <section className="achievement">

        <div className="box">
          <h2>500+</h2>
          <p>Events Planned</p>
        </div>

        <div className="box">
          <h2>1000+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="box">
          <h2>200+</h2>
          <p>Trusted Vendors</p>
        </div>

        <div className="box">
          <h2>4.9 ★</h2>
          <p>Customer Rating</p>
        </div>

      </section>

      <section className="services" id="services">

        <h2>Our Services</h2>

        <p className="service-text">
          Everything you need to make your celebration memorable.
        </p>

        <div className="service-container">

          <div className="service-card">
            <div className="icon">🏛️</div>
            <h3>Wedding Venue</h3>
            <p>Discover beautiful venues for weddings and special events.</p>
          </div>

          <div className="service-card">
            <div className="icon">📸</div>
            <h3>Photography</h3>
            <p>Capture every special moment with professional photographers.</p>
          </div>

          <div className="service-card">
            <div className="icon">🌸</div>
            <h3>Decoration</h3>
            <p>Elegant decorations to match your dream celebration.</p>
          </div>

          <div className="service-card">
            <div className="icon">🍽️</div>
            <h3>Catering</h3>
            <p>Delicious food and customized menus for every event.</p>
          </div>

          <div className="service-card">
            <div className="icon">💄</div>
            <h3>Makeup</h3>
            <p>Experienced makeup artists for your perfect look.</p>
          </div>

          <div className="service-card">
            <div className="icon">🎵</div>
            <h3>Music & DJ</h3>
            <p>Make your event lively with DJs and live performances.</p>
          </div>

        </div>

      </section>
      <section className="vendors" id="vendors">

        <div className="vendor-heading">

          <h2>Featured Vendors</h2>

          <p className="vendor-text">
            Meet our trusted partners who make every celebration unforgettable.
          </p>

        </div>

        <div className="vendor-container">

          <div className="vendor-card">

            <img src={royalPalace} alt="Royal Palace" />

            <div className="vendor-info">

              <h3>Royal Palace</h3>

              <p>🏛️ Wedding Venue</p>

              <p>⭐ 4.9 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">Starting from ₹50,000</p>

              <Link to="/booking">
                <button>Book Now</button>
              </Link>

            </div>

          </div>

          <div className="vendor-card">

            <img src={dreamClicks} alt="Dream Clicks" />

            <div className="vendor-info">

              <h3>Dream Clicks</h3>

              <p>📸 Photography</p>

              <p>⭐ 4.8 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">Starting from ₹20,000</p>

              <button>Book Now</button>

            </div>

          </div>

          <div className="vendor-card">

            <img src={elegantDecor} alt="Elegant Decor" />

            <div className="vendor-info">

              <h3>Elegant Decor</h3>

              <p>🌸 Decoration</p>

              <p>⭐ 4.9 Rating</p>

              <p>📍 Guwahati, Assam</p>

              <p className="price">Starting from ₹35,000</p>

              <button>Book Now</button>

            </div>

          </div>

        </div>

      </section>

      <section className="how-it-works">

        <h2>How It Works</h2>

        <p className="how-text">
          Planning your perfect event is just three simple steps.
        </p>

        <div className="steps-container">

          <div className="step-card">

            <h1>1</h1>

            <h3>Browse Services</h3>

            <p>
              Explore venues, photographers, caterers, decorators and more.
            </p>

          </div>

          <div className="step-card">

            <h1>2</h1>

            <h3>Choose Your Vendor</h3>

            <p>
              Select the vendors that best suit your budget and requirements.
            </p>

          </div>

          <div className="step-card">

            <h1>3</h1>

            <h3>Celebrate Your Event</h3>

            <p>
              Sit back and enjoy your special day with hassle-free planning.
            </p>

          </div>

        </div>

      </section>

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

export default Home;