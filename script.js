function generateBudget() {

    let eventType = document.getElementById("eventType").value;
    let budgetType = document.getElementById("budgetType").value;

    let output = "";

    // WEDDING

    if (eventType == "Wedding" && budgetType == "Low") {

        output = `
        <h3>AI Recommendation</h3>

        Venue Cost : ₹30,000 <br>
        Photography : ₹15,000 <br>
        Decoration : ₹20,000 <br>
        Catering : ₹35,000 <br><br>

        <b>Total Budget : ₹1,00,000</b>

        <br><br>

        Suggested Package : Basic Wedding Package
        `;

    }

    else if (eventType == "Wedding" && budgetType == "Medium") {

        output = `
        <h3>AI Recommendation</h3>

        Venue Cost : ₹50,000 <br>
        Photography : ₹25,000 <br>
        Decoration : ₹30,000 <br>
        Catering : ₹45,000 <br><br>

        <b>Total Budget : ₹1,50,000</b>

        <br><br>

        Suggested Package : Standard Wedding Package
        `;

    }

    else if (eventType == "Wedding" && budgetType == "Premium") {

        output = `
        <h3>AI Recommendation</h3>

        Venue Cost : ₹80,000 <br>
        Photography : ₹40,000 <br>
        Decoration : ₹50,000 <br>
        Catering : ₹80,000 <br><br>

        <b>Total Budget : ₹2,50,000</b>

        <br><br>

        Suggested Package : Premium Wedding Package
        `;

    }


    // BIRTHDAY

    else if (eventType == "Birthday" && budgetType == "Low") {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹30,000

        <br><br>

        Suggested Package : Basic Birthday Package
        `;

    }

    else if (eventType == "Birthday" && budgetType == "Medium") {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹50,000

        <br><br>

        Suggested Package : Standard Birthday Package
        `;

    }

    else if (eventType == "Birthday" && budgetType == "Premium") {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹80,000

        <br><br>

        Suggested Package : Premium Birthday Package
        `;

    }


    // ANNIVERSARY

    else if (eventType == "Anniversary" && budgetType == "Low") {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹40,000

        <br><br>

        Suggested Package : Basic Anniversary Package
        `;

    }

    else if (eventType == "Anniversary" && budgetType == "Medium") {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹70,000

        <br><br>

        Suggested Package : Standard Anniversary Package
        `;

    }

    else {

        output = `
        <h3>AI Recommendation</h3>

        Total Budget : ₹1,00,000

        <br><br>

        Suggested Package : Premium Anniversary Package
        `;

    }


    document.getElementById("result").innerHTML = output;

}

function comingSoon() {
    alert("This category will be available in future updates.");
}

// ================= REGISTER =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {

            const response = await fetch("http://localhost:6001/register", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                })

            });

            const data = await response.json();

            alert(data.message);

        } catch (error) {

            console.log(error);
            alert("Server Error!");

        }

    });

}

// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {

            const response = await fetch("http://localhost:6001/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })

            });

            const data = await response.json();

            alert(data.message);

            if (data.message === "Login Successful") {

                window.location.href = "index.html";

            }

        } catch (error) {

            console.log(error);
            alert("Server Error!");

        }

    });

}

// ================= BOOKING =================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        // Get venue name from URL
        const params = new URLSearchParams(window.location.search);
        const venue_name = params.get("venue");

        const customer_name = document.getElementById("customerName").value;
        const customer_email = document.getElementById("customerEmail").value;

        const response = await fetch("http://localhost:6001/bookVenue", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                venue_name,
                customer_name,
                customer_email
            })

        });

        const data = await response.json();

        alert(data.message);

        if (data.message === "Venue Booked Successfully!") {

            window.location.href = "weddingvenues.html";

        }

    });

}
// ================= CHECK ROYAL PALACE BOOKING =================

const royalBtn = document.getElementById("royalBtn");

if (royalBtn) {

    fetch("http://localhost:6001/checkVenue/Royal%20Palace")

        .then(response => response.json())

        .then(data => {

            if (data.booked) {

                royalBtn.innerHTML = "BOOKED";
                royalBtn.disabled = true;
                royalBtn.style.backgroundColor = "gray";
                royalBtn.style.cursor = "not-allowed";

            }

        })

        .catch(error => console.log(error));

}