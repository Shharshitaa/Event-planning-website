import { Link } from "react-router-dom";
import { useState } from "react";

function Booking() {

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [occasion, setOccasion] = useState("");

  const handleBooking = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch("https://eventora-backend-ux5s.onrender.com/bookVenue", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          venue_name: "Royal Palace",
          customer_name: customerName,
          customer_email: customerEmail,
          phone: phone,
          event_date: eventDate,
          occasion: occasion

        })

      });

      const data = await response.json();

      alert(data.message);

      if (data.message === "Venue Booked Successfully!") {

        setCustomerName("");
        setCustomerEmail("");
        setPhone("");
        setEventDate("");
        setOccasion("");

      }

    } catch (error) {

      alert("Server Error");

    }

  };

  return (

    <>

      <nav className="navbar">

        <div className="logo">
          Eventora
        </div>

        <ul className="nav-links">

          <li><Link to="/">Home</Link></li>
          <li><Link to="/vendors">Vendors</Link></li>
          <li><Link to="/aiplanner">AI Planner</Link></li>
          <li><Link to="/contact">Contact</Link></li>

        </ul>

      </nav>

      <section className="login-section">

        <div className="login-box">

          <h1>Book Your Venue</h1>

          <form onSubmit={handleBooking}>

            <input
              type="text"
              placeholder="Enter Full Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              required
            />

            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              required
            >
              <option value="">Select Occasion</option>
              <option>Wedding</option>
              <option>Reception</option>
              <option>Engagement</option>
              <option>Birthday</option>
              <option>Anniversary</option>
              <option>Corporate Event</option>
              <option>Other</option>
            </select>

            <button type="submit">
              Confirm Booking
            </button>

          </form>

        </div>

      </section>

    </>

  );

}

export default Booking;