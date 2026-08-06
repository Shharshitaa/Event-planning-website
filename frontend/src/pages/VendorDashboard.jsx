import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function VendorDashboard() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        fetch("https://eventora-backend-ux5s.onrender.com/vendorBookings")
            .then((res) => res.json())
            .then((data) => setBookings(data))
            .catch((err) => console.log(err));

    }, []);
    return (
        <>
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

            <section className="services">

                <h1>Vendor Dashboard</h1>

                <p className="service-text">
                    Welcome! Complete your business profile and manage your business.
                </p>

                <div className="service-container">

                    {/* Business Profile */}

                    <div className="service-card">

                        <h3>Business Profile</h3>

                        <input
                            type="text"
                            placeholder="Business Name"
                            style={{ width: "100%", marginBottom: "12px" }}
                        />

                        <input
                            type="text"
                            placeholder="Category (Venue, Photographer, etc.)"
                            style={{ width: "100%", marginBottom: "12px" }}
                        />

                        <input
                            type="text"
                            placeholder="Location"
                            style={{ width: "100%", marginBottom: "12px" }}
                        />

                        <input
                            type="number"
                            placeholder="Starting Price"
                            style={{ width: "100%", marginBottom: "12px" }}
                        />

                        <textarea
                            placeholder="Business Description"
                            rows="5"
                            style={{
                                width: "100%",
                                padding: "12px",
                                borderRadius: "8px",
                                marginBottom: "15px"
                            }}
                        ></textarea>

                        <button>Save Profile</button>

                    </div>

                    {/* Bookings */}

                    <div className="service-card">

                        <h3>Bookings Received</h3>

                        <div
                            style={{
                                marginTop: "20px",
                                background: "#FFF8F5",
                                padding: "15px",
                                borderRadius: "10px",
                                textAlign: "left"
                            }}
                        >

                            <h4>Customer Name</h4>
                            <p>Harshita Sharma</p>

                            <h4>Occasion</h4>
                            <p>Wedding</p>

                            <h4>Venue</h4>
                            <p>Royal Palace</p>

                            <h4>Status</h4>

                            <span
                                style={{
                                    background: "#FFE8A3",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "14px"
                                }}
                            >
                                Pending
                            </span>

                        </div>
                        {/* Services */}

                        <div className="service-card">

                            <h3>Your Services</h3>

                            <p>No services added yet.</p>

                        </div>

                    </div>
                </div>

            </section>
        </>
    )
}


export default VendorDashboard;