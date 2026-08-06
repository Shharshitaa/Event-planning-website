import { Link } from "react-router-dom";
import { useState } from "react";

function AIPlanner() {

  const [eventType, setEventType] = useState("Wedding");
  const [budgetType, setBudgetType] = useState("Low");
  const [result, setResult] = useState("");

  const generateBudget = () => {

    let output = "";

    // WEDDING

    if (eventType === "Wedding" && budgetType === "Low") {

      output = `
Venue Cost : ₹30,000

Photography : ₹15,000

Decoration : ₹20,000

Catering : ₹35,000

Total Budget : ₹1,00,000

Suggested Package : Basic Wedding Package`;

    }

    else if (eventType === "Wedding" && budgetType === "Medium") {

      output = `
Venue Cost : ₹50,000

Photography : ₹25,000

Decoration : ₹30,000

Catering : ₹45,000

Total Budget : ₹1,50,000

Suggested Package : Standard Wedding Package`;

    }

    else if (eventType === "Wedding" && budgetType === "Premium") {

      output = `
Venue Cost : ₹80,000

Photography : ₹40,000

Decoration : ₹50,000

Catering : ₹80,000

Total Budget : ₹2,50,000

Suggested Package : Premium Wedding Package`;

    }

    // BIRTHDAY

    else if (eventType === "Birthday" && budgetType === "Low") {

      output = `
Total Budget : ₹30,000

Suggested Package : Basic Birthday Package`;

    }

    else if (eventType === "Birthday" && budgetType === "Medium") {

      output = `
Total Budget : ₹50,000

Suggested Package : Standard Birthday Package`;

    }

    else if (eventType === "Birthday" && budgetType === "Premium") {

      output = `
Total Budget : ₹80,000

Suggested Package : Premium Birthday Package`;

    }

    // ANNIVERSARY

    else if (eventType === "Anniversary" && budgetType === "Low") {

      output = `
Total Budget : ₹40,000

Suggested Package : Basic Anniversary Package`;

    }

    else if (eventType === "Anniversary" && budgetType === "Medium") {

      output = `
Total Budget : ₹70,000

Suggested Package : Standard Anniversary Package`;

    }

    else {

      output = `
Total Budget : ₹1,00,000

Suggested Package : Premium Anniversary Package`;

    }

    setResult(output);

  };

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

        <div className="planner-container">

          {/* AI Budget Planner */}

          <div className="planner-card">

            <h2>🤖 Smart Budget Planner</h2>

            <label>Event Type</label>

            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Anniversary</option>
            </select>

            <label>Budget Preference</label>

            <select
              value={budgetType}
              onChange={(e) => setBudgetType(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>Premium</option>
            </select>

            <button onClick={generateBudget}>
              Generate Recommendation
            </button>

            <div
              style={{
                marginTop: "25px",
                whiteSpace: "pre-line",
                lineHeight: "1.8",
                color: "#444"
              }}
            >
              {result}
            </div>

          </div>

          {/* Guest RSVP */}

          <div className="planner-card">

            <h2>👥 Guest RSVP</h2>

            <p style={{ margin: "20px 0" }}>
              Manage your guest list, send invitations and track RSVP responses.
            </p>

            <button
              disabled
              style={{
                opacity: 0.6,
                cursor: "not-allowed"
              }}
            >
              Coming Soon
            </button>

          </div>

          {/* Seating Arrangement */}

          <div className="planner-card">

            <h2>🪑 Seating Arrangement</h2>

            <p style={{ margin: "20px 0" }}>
              Organize seating plans for your guests with an easy drag-and-drop layout.
            </p>

            <button
              disabled
              style={{
                opacity: 0.6,
                cursor: "not-allowed"
              }}
            >
              Coming Soon
            </button>

          </div>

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

            <p><Link to="/">Home</Link></p>

            <p><Link to="/vendors">Vendors</Link></p>

            <p><Link to="/aiplanner">AI Budget Planner</Link></p>

            <p><Link to="/contact">Contact</Link></p>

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