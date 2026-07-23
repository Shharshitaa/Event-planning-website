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