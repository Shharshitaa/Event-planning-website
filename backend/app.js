const express = require("express");
const db = require("./db");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Eventora Backend Running...");
});

// Register

app.post("/register", (req, res) => {

    const { name, email, password, role } = req.body;

    const sql = "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";

    db.query(sql, [name, email, password, role], (err, result) => {

        if (err) {
            console.log(err);
            return res.json({
                message: "Registration Failed"
            });
        }

        res.json({
            message: "Registration Successful!"
        });

    });

});

// Login

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {

            console.log(err);

            return res.json({
                message: "Server Error"
            });

        }

        if (result.length > 0) {

            res.json({
                message: "Login Successful",
                role: result[0].role
            });

        } else {

            res.json({
                message: "Invalid Email or Password"
            });

        }

    });

});

// Book Venue

app.post("/bookVenue", (req, res) => {

    const {
        venue_name,
        customer_name,
        customer_email,
        phone,
        event_date,
        occasion
    } = req.body;

    const sql = `
        INSERT INTO bookings
        (venue_name, customer_name, customer_email, phone, event_date, occasion)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [venue_name, customer_name, customer_email, phone, event_date, occasion],
        (err, result) => {

            if (err) {

                if (err.code === "ER_DUP_ENTRY") {

                    return res.json({
                        message: "This venue is already booked."
                    });

                }

                console.log(err);

                return res.json({
                    message: "Booking Failed"
                });

            }

            res.json({
                message: "Venue Booked Successfully!"
            });

        }
    );

});

// Vendor Bookings

app.get("/vendorBookings", (req, res) => {

    const sql = "SELECT * FROM bookings";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.json([]);
        }

        res.json(result);

    });

});

app.get("/adminStats", (req, res) => {

    const stats = {};

    db.query("SELECT COUNT(*) AS totalUsers FROM users", (err, users) => {

        if (err) return res.json(stats);

        stats.totalUsers = users[0].totalUsers;

        db.query("SELECT COUNT(*) AS totalBookings FROM bookings", (err, bookings) => {

            if (err) return res.json(stats);

            stats.totalBookings = bookings[0].totalBookings;

            db.query(
                "SELECT COUNT(*) AS totalVendors FROM users WHERE role='vendor'",
                (err, vendors) => {

                    if (err) return res.json(stats);

                    stats.totalVendors = vendors[0].totalVendors;

                    res.json(stats);

                }
            );

        });

    });

});

const PORT = process.env.PORT || 6001;

app.listen(PORT, () => {
    console.log(`Eventora Backend is running on port ${PORT}`);
});