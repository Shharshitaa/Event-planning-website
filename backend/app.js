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

app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    const sql = "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(sql, [name, email, password], (err, result) => {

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
                message: "Login Successful"
            });

        } else {

            res.json({
                message: "Invalid Email or Password"
            });

        }

    });

});

app.post("/bookVenue", (req, res) => {

    const { venue_name, customer_name, customer_email } = req.body;

    const sql = `
        INSERT INTO bookings
        (venue_name, customer_name, customer_email)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [venue_name, customer_name, customer_email], (err, result) => {

        if (err) {

            // Duplicate venue (already booked)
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

    });

});

app.get("/checkVenue/:venue", (req, res) => {

    const venue = req.params.venue;

    const sql = "SELECT * FROM bookings WHERE venue_name = ?";

    db.query(sql, [venue], (err, result) => {

        if (err) {

            return res.json({
                booked: false
            });

        }

        if (result.length > 0) {

            res.json({
                booked: true
            });

        } else {

            res.json({
                booked: false
            });

        }

    });

});

const PORT = 6001;

app.listen(PORT, () => {
    console.log(`Eventora Backend is running on port ${PORT}`);
});